function AdminHeader({ email, onLogout }) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Euphoria admin
        </p>
        <h1 className="poppins mt-2 text-4xl">Správa menu</h1>
        <p className="mt-2 font-sans text-sm text-text-muted">{email}</p>
      </div>

      <button
        className="border border-border px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] 
        transition hover:border-secondary"
        type="button"
        onClick={onLogout}
      >
        Odhlásiť
      </button>
    </header>
  );
}

export default AdminHeader;
