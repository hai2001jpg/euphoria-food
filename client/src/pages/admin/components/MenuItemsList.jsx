import { useEffect, useMemo, useRef, useState } from "react";

import SearchBar from "@/components/ui/SearchBar";

const ITEMS_BATCH_SIZE = 12;

function MenuItemsList({
  editingItemId,
  isDeleting,
  isSaving,
  isSearchActive,
  isSearchLoading,
  menuQuery,
  onDelete,
  onEdit,
  onSearchChange,
  onSearchClear,
  searchTerm,
  items,
}) {
  const loadMoreRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_BATCH_SIZE);
  const visibleItems = useMemo(() => {
    return items.slice(0, visibleCount);
  }, [items, visibleCount]);
  const hasMoreItems = visibleCount < items.length;

  useEffect(() => {
    const sentinel = loadMoreRef.current;

    if (!sentinel || !hasMoreItems) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((currentCount) => {
            return Math.min(currentCount + ITEMS_BATCH_SIZE, items.length);
          });
        }
      },
      {
        rootMargin: "240px 0px",
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMoreItems, items.length]);

  const showEmptySearchState = isSearchActive && !menuQuery.isLoading && !menuQuery.isError && items.length === 0;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="poppins text-2xl">Položky v menu</h2>

          {items.length > 0 && (
            <p className="font-sans text-sm text-text-muted">
              Zobrazené {visibleItems.length} z {items.length}
            </p>
          )}
        </div>

        <SearchBar
          className="xl:max-w-xs"
          clearButtonClassName="text-primary hover:text-primary-dark"
          inputClassName="border-border bg-white text-secondary placeholder:text-text-muted/60 focus:border-primary"
          isLoading={isSearchLoading}
          label="Hľadať položku"
          labelClassName="text-text-muted"
          onChange={onSearchChange}
          onClear={onSearchClear}
          placeholder="Názov položky"
          statusClassName="text-text-muted"
          value={searchTerm}
        />
      </div>

      {menuQuery.isLoading && (
        <p className="font-sans text-sm text-text-muted">Načítavam položky...</p>
      )}

      {menuQuery.isError && (
        <p className="border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
          {menuQuery.error.message}
        </p>
      )}

      {showEmptySearchState ? (
        <div className="border border-border bg-white px-4 py-8 text-center font-sans text-sm text-text-muted">
          Nenašli sa žiadne položky podľa zadaného názvu.
        </div>
      ) : (
        <div className="grid gap-4">
          {visibleItems.map((item) => (
            <article
              key={item.firestoreId || item.id}
              className={`grid gap-4 border bg-white p-4 sm:grid-cols-[96px_1fr_auto] ${editingItemId === item.id?.toString()
                ? "border-primary"
                : "border-border"
                }`}
            >
              {item.imageUrl && (
                <img
                  alt={item.name}
                  className="h-24 w-24 object-cover"
                  src={item.imageUrl}
                />
              )}
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {item.category}
                </p>
                <h2 className="poppins mt-1 text-sm">Kód: <span className="text-primary-dark text-lg">{item.id}</span></h2>
                <h3 className="poppins mt-1 text-xl">{item.name}</h3>
                <p className="mt-2 font-sans text-sm leading-6 text-text-muted">{item.description}</p>
                <p className="mt-2 font-sans text-sm font-semibold">{Number(item.price).toFixed(2)} €</p>
              </div>
              <div className="flex flex-row gap-2 self-start sm:flex-col">
                <button
                  className="border border-border px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition
                  hover:border-secondary disabled:cursor-not-allowed disabled:opacity-60"
                  type="button"
                  onClick={() => onEdit(item)}
                  disabled={isSaving}
                >
                  Upraviť
                </button>
                <button
                  className="border border-border px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition
                  hover:border-red-500 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                  type="button"
                  onClick={() => onDelete(item)}
                  disabled={isDeleting || isSaving}
                >
                  Vymazať
                </button>
              </div>
            </article>
          ))}

          <div ref={loadMoreRef} className="min-h-8">
            {hasMoreItems && (
              <p className="py-2 text-center font-sans text-sm text-text-muted">
                Načítavam ďalšie položky...
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default MenuItemsList;
