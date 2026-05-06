function DeleteMenuItemModal({ error, isDeleting, item, onCancel, onConfirm }) {
  if (!item) {
    return null;
  }

  return (
    <div
      aria-labelledby="delete-menu-item-title"
      aria-modal="true"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 px-4"
      role="dialog"
    >
      <section className="w-full max-w-md border border-border bg-white p-5 text-secondary shadow-2xl">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
            Vymazanie položky
          </p>
          <h2 id="delete-menu-item-title" className="poppins text-2xl">
            Naozaj vymazať?
          </h2>
          <p className="font-sans text-sm leading-6 text-text-muted">
            Položka <strong className="text-secondary">{item.name}</strong> s ID{" "}
            <strong className="text-secondary">{item.id}</strong> bude odstránená z menu.
          </p>
        </div>

        {item.imageUrl && (
          <div className="mt-4 flex items-center gap-3 border border-border bg-surface p-3">
            <img
              alt={item.name}
              className="h-16 w-16 object-cover"
              src={item.imageUrl}
            />
            <p className="font-sans text-sm text-text-muted">
              Pri vymazaní sa odstráni aj uložený obrázok položky.
            </p>
          </div>
        )}

        {error && (
          <p className="mt-4 border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            className="border border-border px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] transition 
            hover:border-secondary disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Zrušiť
          </button>
          <button
            className="border border-red-600 bg-red-600 px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] 
            text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? "Mažem..." : "Vymazať"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default DeleteMenuItemModal;
