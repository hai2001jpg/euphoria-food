function DailyMenuImage({ item }) {
    const images = [
        {
            alt: item.mainDish?.name,
            label: "Hlavné",
            src: item.mainDish?.imageUrl,
        },
        item.sideDish ? {
            alt: item.sideDish?.name,
            label: "Príloha",
            src: item.sideDish?.imageUrl,
        } : null,
    ].filter(Boolean);
    const hasSideDish = Boolean(item.sideDish);

    return (
        <div className={`relative grid h-36 overflow-hidden ${hasSideDish ? "grid-cols-2" : "grid-cols-1"}`}>
            {images.map((image) => (
                <div key={image.label} className="relative min-w-0 bg-surface-dark">
                    {image.src ? (
                        <img
                            alt={image.alt}
                            className="h-full w-full object-cover brightness-[0.82] saturate-[0.85] transition duration-500 
                            group-hover:scale-[1.06] group-hover:brightness-100 group-hover:saturate-100"
                            height="300"
                            loading="lazy"
                            src={image.src}
                            width="400"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-secondary-light/40 px-3 text-center 
                        font-sans text-md font-semibold uppercase tracking-[0.16em] text-white/35">
                            {image.label}
                        </div>
                    )}
                </div>
            ))}

            {hasSideDish && (
                <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border 
                border-white/10 bg-surface-dark/90 font-sans text-lg font-semibold text-primary shadow-lg rounded-full">
                    +
                </div>
            )}
        </div>
    );
}
export default DailyMenuImage;