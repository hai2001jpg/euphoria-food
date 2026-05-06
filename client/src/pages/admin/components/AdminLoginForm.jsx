function AdminLoginForm({ error, loginForm, onSubmit, setLoginForm }) {
  return (
    <main className="min-h-screen bg-surface px-4 py-10 text-secondary">
      <section className="mx-auto flex max-w-sm flex-col gap-6 border border-border bg-white p-6">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Euphoria admin
          </p>
          <h1 className="poppins mt-2 text-3xl">Prihlásenie</h1>
        </div>

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
            Email
            <input
              className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
              type="email"
              value={loginForm.email}
              onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
              required
            />
          </label>

          <label className="flex flex-col gap-2 font-sans text-sm font-semibold">
            Heslo
            <input
              className="border border-border px-3 py-2 font-normal outline-none focus:border-primary"
              type="password"
              value={loginForm.password}
              onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
              required
            />
          </label>

          {error && (
            <p className="border border-red-200 bg-red-50 px-3 py-2 font-sans text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            className="bg-primary px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-black transition 
            hover:bg-primary-dark hover:text-white"
            type="submit"
          >
            Prihlásiť
          </button>
        </form>
      </section>
    </main>
  );
}

export default AdminLoginForm;
