import { useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDebounce } from "@/hooks/useDebounce";
import { auth } from "@/lib/firebase";
import {
  createMenuItem,
  deleteMenuItem,
  fetchMenuItems,
  updateMenuItem,
} from "@/lib/menuApi";
import { compareMenuItemIds } from "@/lib/menuSort";
import AdminHeader from "@/pages/admin/components/AdminHeader";
import AdminLoginForm from "@/pages/admin/components/AdminLoginForm";
import DailyMenuEditor from "@/pages/admin/components/DailyMenuEditor";
import DeleteMenuItemModal from "@/pages/admin/components/DeleteMenuItemModal";
import MenuItemForm from "@/pages/admin/components/MenuItemForm";
import MenuItemsList from "@/pages/admin/components/MenuItemsList";
import { login } from "@/pages/admin/Login";
import {
  buildCreateMenuFormData,
  buildUpdateMenuFormData,
  initialMenuForm,
  joinList,
} from "@/pages/admin/menuForm";

function Admin() {
  const queryClient = useQueryClient();
  const formSectionRef = useRef(null);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [form, setForm] = useState(initialMenuForm);
  const [editingItemId, setEditingItemId] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [itemPendingDelete, setItemPendingDelete] = useState(null);
  const [menuSearchTerm, setMenuSearchTerm] = useState("");
  const [error, setError] = useState("");
  const isEditing = Boolean(editingItemId);
  const debouncedMenuSearchTerm = useDebounce(menuSearchTerm, 350).trim();
  const isMenuSearchActive = debouncedMenuSearchTerm.length > 0;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const allMenuQuery = useQuery({
    queryKey: ["menu", "admin", "all"],
    queryFn: () => fetchMenuItems(),
    enabled: Boolean(user),
  });

  const searchMenuQuery = useQuery({
    queryKey: ["menu", "admin", "search", debouncedMenuSearchTerm],
    queryFn: () => fetchMenuItems({ search: debouncedMenuSearchTerm }),
    enabled: Boolean(user) && isMenuSearchActive,
  });

  const menuQuery = isMenuSearchActive ? searchMenuQuery : allMenuQuery;

  const sortedMenuItems = useMemo(() => {
    return [...(menuQuery.data || [])].sort((firstItem, secondItem) => {
      return compareMenuItemIds(firstItem.id, secondItem.id);
    });
  }, [menuQuery.data]);

  const dailyMenuItems = useMemo(() => {
    return [...(allMenuQuery.data || [])].sort((firstItem, secondItem) => {
      return compareMenuItemIds(firstItem.id, secondItem.id);
    });
  }, [allMenuQuery.data]);

  const createMutation = useMutation({
    mutationFn: async () => {
      const token = await user.getIdToken();
      const formData = buildCreateMenuFormData(form);
      return createMenuItem(formData, token);
    },
    onSuccess: () => {
      resetForm();
      setError("");
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (mutationError) => {
      setError(mutationError.message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      const token = await user.getIdToken();
      const formData = buildUpdateMenuFormData(form);
      return updateMenuItem(editingItemId, formData, token);
    },
    onSuccess: () => {
      resetForm();
      setError("");
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (mutationError) => {
      setError(mutationError.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const token = await user.getIdToken();
      return deleteMenuItem(id, token);
    },
    onSuccess: (data, deletedId) => {
      if (editingItemId === deletedId?.toString()) {
        resetForm();
      }

      setItemPendingDelete(null);
      setError("");
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (mutationError) => {
      setError(mutationError.message);
    },
  });

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await login(loginForm.email, loginForm.password);
    } catch (loginError) {
      setError(loginError.message);
    }
  };

  const resetForm = () => {
    setForm(initialMenuForm);
    setEditingItemId(null);
    setFileInputKey((currentKey) => currentKey + 1);
  };

  const handleEditItem = (item) => {
    setForm({
      id: item.id?.toString() || "",
      name: item.name || "",
      description: item.description || "",
      price: item.price?.toString() || "",
      category: item.category || "hlavne",
      ingredients: joinList(item.ingredients),
      alergens: joinList(item.alergens),
      image: null,
      imageUrl: item.imageUrl || "",
    });
    setEditingItemId(item.id?.toString() || item.firestoreId);
    setFileInputKey((currentKey) => currentKey + 1);
    setError("");

    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        formSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  const handleRequestDelete = (item) => {
    deleteMutation.reset();
    setError("");
    setItemPendingDelete(item);
  };

  const handleMenuSearchChange = (value) => {
    setMenuSearchTerm(value);
  };

  const clearMenuSearch = () => {
    setMenuSearchTerm("");
  };

  const handleCancelDelete = () => {
    deleteMutation.reset();
    setItemPendingDelete(null);
  };

  const handleConfirmDelete = () => {
    if (!itemPendingDelete) {
      return;
    }

    setError("");
    deleteMutation.mutate(itemPendingDelete.id);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!isEditing && !form.image) {
      setError("Vyber obrázok položky.");
      return;
    }

    if (isEditing) {
      updateMutation.mutate();
      return;
    }

    createMutation.mutate();
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  if (!authReady) {
    return (
      <main className="min-h-screen bg-surface px-4 py-10 text-secondary">
        <p className="font-sans text-sm text-text-muted">Načítavam...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <AdminLoginForm
        error={error}
        loginForm={loginForm}
        onSubmit={handleLogin}
        setLoginForm={setLoginForm}
      />
    );
  }

  return (
    <main className="min-h-screen bg-surface px-4 py-8 text-secondary sm:px-6 lg:px-10">
      <section className="mx-auto flex max-w-6xl flex-col gap-8">
        <AdminHeader email={user.email} onLogout={() => signOut(auth)} />

        <DailyMenuEditor menuItems={dailyMenuItems} user={user} />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
          <div ref={formSectionRef} className="scroll-mt-6 lg:sticky lg:top-6 lg:self-start">
            <MenuItemForm
              error={error}
              fileInputKey={fileInputKey}
              form={form}
              isEditing={isEditing}
              isSaving={isSaving}
              onCancelEdit={resetForm}
              onSubmit={handleSubmit}
              setForm={setForm}
            />
          </div>

          <MenuItemsList
            editingItemId={editingItemId}
            isDeleting={deleteMutation.isPending}
            isSaving={isSaving}
            items={sortedMenuItems}
            isSearchActive={isMenuSearchActive}
            isSearchLoading={searchMenuQuery.isFetching || menuSearchTerm.trim() !== debouncedMenuSearchTerm}
            menuQuery={menuQuery}
            onDelete={handleRequestDelete}
            onEdit={handleEditItem}
            onSearchChange={handleMenuSearchChange}
            onSearchClear={clearMenuSearch}
            searchTerm={menuSearchTerm}
          />
        </div>
      </section>

      <DeleteMenuItemModal
        error={deleteMutation.error?.message || ""}
        isDeleting={deleteMutation.isPending}
        item={itemPendingDelete}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </main>
  );
}

export default Admin;
