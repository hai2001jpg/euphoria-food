import { categoryOptions } from "@/pages/admin/menuForm";

function MenuItemForm({
  error,
  fileInputKey,
  form,
  isEditing,
  isSaving,
  onCancelEdit,
  onSubmit,
  setForm,
}) {
  return (
    <form className="flex flex-col gap-4 border border-border bg-white p-5" onSubmit={onSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="poppins text-2xl">
          {isEditing ? "Úprava položky" : "Nová položka"}
        </h2>

        {isEditing && (
          <button
            className="border border-border px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition 
            hover:border-secondary"
            type="button"
            onClick={onCancelEdit}
          >
            Zrušiť úpravu
          </button>
        )}
      </div>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        ID
        <input
          className="border border-border px-3 py-2 font-normal outline-none focus:border-primary disabled:bg-surface-raised 
          disabled:text-text-muted"
          disabled={isEditing}
          placeholder="1a"
          type="text"
          value={form.id}
          onChange={(event) => setForm({ ...form, id: event.target.value })}
          required
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        Názov
        <input
          className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        Popis
        <textarea
          className="min-h-28 resize-y border border-border px-3 py-2 font-normal outline-none focus:border-primary"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          required
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
          Cena
          <input
            className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
            min="0"
            step="0.01"
            type="number"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
            required
          />
        </label>

        <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
          Kategória
          <select
            className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          >
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        Ingrediencie
        <input
          className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
          placeholder="ryža, losos, avokádo"
          value={form.ingredients}
          onChange={(event) => setForm({ ...form, ingredients: event.target.value })}
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        Alergény
        <input
          className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
          placeholder="ryby, sója, sezam"
          value={form.alergens}
          onChange={(event) => setForm({ ...form, alergens: event.target.value })}
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
        Obrázok
        <input
          key={fileInputKey}
          accept="image/jpeg,image/png,image/webp"
          className="border border-border px-3 py-2 font-normal outline-none file:mr-4 file:border-0 file:bg-primary file:px-3 
          file:py-2 file:font-sans file:text-sm file:font-semibold focus:border-primary"
          type="file"
          onChange={(event) => setForm({ ...form, image: event.target.files?.[0] || null })}
          required={!isEditing}
        />
      </label>

      {isEditing && form.imageUrl && (
        <div className="flex items-center gap-3 border border-border bg-surface p-3">
          <img
            alt={form.name}
            className="h-16 w-16 object-cover"
            src={form.imageUrl}
          />
          <p className="font-sans text-sm text-text-muted">
            Aktuálny obrázok ostane zachovaný, ak nevyberieš nový súbor.
          </p>
        </div>
      )}

      {error && (
        <p className="border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        className="bg-primary px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-black transition 
        hover:bg-primary-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={isSaving}
      >
        {isSaving
          ? "Ukladám..."
          : isEditing
            ? "Uložiť zmeny"
            : "Vytvoriť položku"}
      </button>
    </form>
  );
}

export default MenuItemForm;
