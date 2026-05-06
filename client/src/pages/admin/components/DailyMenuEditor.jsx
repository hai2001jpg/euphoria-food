import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { dailyMenuDays, MAX_DAILY_MENU_ITEMS } from "@/lib/dailyMenu";
import { fetchDailyMenuByDay, updateDailyMenu } from "@/lib/dailyMenuApi";

function toDailyMenuRows(dailyMenu) {
  return (dailyMenu?.items || []).map((item) => ({
    mainDishId: item.mainDishId,
    sideDishId: item.sideDishId || "",
    price: item.price?.toString() || "",
  }));
}

function getDefaultDailyMenuPrice(mainDish, sideDish) {
  const mainDishPrice = Number(mainDish?.price);
  const sideDishPrice = Number(sideDish?.price);

  if (!Number.isFinite(mainDishPrice)) {
    return "";
  }

  if (!sideDish) {
    return mainDishPrice.toFixed(2);
  }

  if (!Number.isFinite(sideDishPrice)) {
    return "";
  }

  return (mainDishPrice + sideDishPrice).toFixed(2);
}

function DailyMenuEditor({ menuItems, user }) {
  const queryClient = useQueryClient();
  const [selectedDay, setSelectedDay] = useState(dailyMenuDays[0].key);
  const [draftsByDay, setDraftsByDay] = useState({});
  const [error, setError] = useState("");

  const mainDishes = useMemo(() => {
    return menuItems.filter((item) => item.category === "hlavne");
  }, [menuItems]);

  const sideDishes = useMemo(() => {
    return menuItems.filter((item) => item.category === "prilohy");
  }, [menuItems]);

  const dailyMenuQuery = useQuery({
    queryKey: ["daily-menu", selectedDay],
    queryFn: () => fetchDailyMenuByDay(selectedDay),
  });

  const selectedDayLabel = dailyMenuDays.find((day) => day.key === selectedDay)?.label;
  const rows = draftsByDay[selectedDay] ?? toDailyMenuRows(dailyMenuQuery.data);
  const canAddRow = rows.length < MAX_DAILY_MENU_ITEMS && mainDishes.length > 0;

  const setRows = (nextRows) => {
    setDraftsByDay((currentDrafts) => ({
      ...currentDrafts,
      [selectedDay]: nextRows,
    }));
  };

  const updateMutation = useMutation({
    mutationFn: async () => {
      const token = await user.getIdToken();
      return updateDailyMenu(selectedDay, rows, token);
    },
    onSuccess: () => {
      setDraftsByDay((currentDrafts) => {
        const nextDrafts = { ...currentDrafts };
        delete nextDrafts[selectedDay];
        return nextDrafts;
      });
      setError("");
      queryClient.invalidateQueries({ queryKey: ["daily-menu", selectedDay] });
      queryClient.invalidateQueries({ queryKey: ["daily-menu", "today"] });
    },
    onError: (mutationError) => {
      setError(mutationError.message);
    },
  });

  const handleAddRow = () => {
    if (!canAddRow) {
      return;
    }

    setRows([
      ...rows,
      {
        mainDishId: mainDishes[0].id,
        sideDishId: "",
        price: getDefaultDailyMenuPrice(mainDishes[0], null),
      },
    ]);
  };

  const handleChangeRow = (index, field, value) => {
    setRows(
      rows.map((row, rowIndex) => {
        if (rowIndex !== index) {
          return row;
        }

        return {
          ...row,
          [field]: value,
        };
      })
    );
  };

  const handleRemoveRow = (index) => {
    setRows(rows.filter((row, rowIndex) => rowIndex !== index));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError("");
    updateMutation.mutate();
  };

  return (
    <section className="border border-border bg-white p-5">
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Denné menu
          </p>
          <h2 className="poppins mt-1 text-2xl">Tvorba denného menu</h2>
        </div>

        <div className="flex flex-wrap overflow-hidden border border-border">
          {dailyMenuDays.map((day) => (
            <button
              key={day.key}
              className={`px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition ${selectedDay === day.key
                  ? "bg-primary text-black"
                  : "bg-white text-text-muted hover:bg-surface"
                }`}
              type="button"
              onClick={() => {
                setSelectedDay(day.key);
                setError("");
              }}
            >
              {day.label}
            </button>
          ))}
        </div>
      </div>

      <form className="mt-5 flex flex-col gap-4" onSubmit={handleSave}>
        {dailyMenuQuery.isLoading && (
          <p className="font-sans text-sm text-text-muted">Načítavam denné menu...</p>
        )}

        {dailyMenuQuery.isError && (
          <p className="border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
            {dailyMenuQuery.error.message}
          </p>
        )}

        {mainDishes.length === 0 && (
          <p className="border border-amber-200 bg-amber-50 px-3 py-2 font-sans text-sm text-amber-800">
            Denné menu potrebuje aspoň jedno hlavné jedlo.
          </p>
        )}

        <div className="flex flex-col gap-3">
          {rows.map((row, index) => (
            <div
              key={`${selectedDay}-${index}`}
              className="grid gap-3 border border-border bg-surface p-3 lg:grid-cols-[1fr_1fr_120px_auto]"
            >
              <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
                Hlavné jedlo
                <select
                  className="border border-border bg-white px-3 py-2 font-normal outline-none focus:border-primary"
                  value={row.mainDishId}
                  onChange={(event) => handleChangeRow(index, "mainDishId", event.target.value)}
                  required
                >
                  {mainDishes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.id} - {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
                Príloha
                <select
                  className="border border-border bg-white px-3 py-2 font-normal outline-none focus:border-primary"
                  value={row.sideDishId}
                  onChange={(event) => handleChangeRow(index, "sideDishId", event.target.value)}
                >
                  <option value="">Bez prílohy</option>
                  {sideDishes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.id} - {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
                Cena
                <input
                  className="border border-border bg-white px-3 py-2 font-normal outline-none focus:border-primary"
                  min="0"
                  step="0.01"
                  type="number"
                  value={row.price}
                  onChange={(event) => handleChangeRow(index, "price", event.target.value)}
                  required
                />
              </label>

              <button
                className="self-end border border-border px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] 
                transition hover:border-red-500 hover:text-red-600"
                type="button"
                onClick={() => handleRemoveRow(index)}
              >
                Odstrániť
              </button>
            </div>
          ))}
        </div>

        {rows.length === 0 && !dailyMenuQuery.isLoading && (
          <p className="font-sans text-sm text-text-muted">
            Pre deň {selectedDayLabel?.toLowerCase()} zatiaľ nie je nastavená žiadna položka.
          </p>
        )}

        {error && (
          <p className="border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            className="border border-border px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] transition 
            hover:border-secondary disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            onClick={handleAddRow}
            disabled={!canAddRow}
          >
            Pridať položku
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="font-sans text-sm text-text-muted">
              {rows.length} / {MAX_DAILY_MENU_ITEMS} položiek
            </p>
            <button
              className="bg-primary px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-primary-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={updateMutation.isPending || rows.length > MAX_DAILY_MENU_ITEMS}
            >
              {updateMutation.isPending ? "Ukladám..." : "Uložiť denné menu"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default DailyMenuEditor;
