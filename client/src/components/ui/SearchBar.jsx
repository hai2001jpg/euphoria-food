function SearchBar({
    className = "",
    clearButtonClassName = "text-primary hover:text-primary-subtle",
    inputClassName = "border-white/10 bg-transparent text-white placeholder:text-white/30",
    isLoading = false,
    label = "Vyhľadávanie",
    labelClassName = "text-white/45",
    onChange,
    onClear,
    placeholder = "Hľadať",
    statusClassName = "text-white/35",
    value = "",
}) {
    const showClearButton = value.length > 0 && onClear;

    return (
        <div className={`flex w-full flex-col gap-2 ${className}`}>
            <label className={`font-sans text-xs font-semibold tracking-[0.14em] uppercase ${labelClassName}`}>
                {label}
                <input
                    aria-busy={isLoading}
                    className={`mt-2 w-full border px-4 py-3 font-sans text-sm outline-none transition focus:border-primary ${inputClassName}`}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    type="search"
                    value={value}
                />
            </label>

            <div className="flex min-h-5 items-center justify-between gap-3">
                <p className={`font-sans text-xs ${statusClassName}`}>
                    {isLoading ? "Vyhľadávam..." : ""}
                </p>

                {showClearButton && (
                    <button
                        className={`font-sans text-xs font-semibold tracking-[0.12em] uppercase transition ${clearButtonClassName}`}
                        onClick={onClear}
                        type="button"
                    >
                        Vymazať
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;
