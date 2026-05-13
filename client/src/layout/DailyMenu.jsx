import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { fetchTodayDailyMenu } from "@/lib/dailyMenuApi";

function isDailyMenuAvailable(date) {
    const currentMinutes = date.getHours() * 60 + date.getMinutes();
    const availableFromMinutes = 10 * 60 + 30; // 10:30 AM
    const availableToMinutes = 14 * 60; // 14:00 PM

    return currentMinutes >= availableFromMinutes && currentMinutes <= availableToMinutes;
}

function formatMenuPrice(item) {
    const dailyMenuPrice = Number(item.price);

    if (!Number.isFinite(dailyMenuPrice)) {
        return null;
    }

    return `${dailyMenuPrice.toFixed(2).replace(".", ",")} €`;
}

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
                            loading="lazy"
                            src={image.src}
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

function DailyMenu() {
    const [currentTime, setCurrentTime] = useState(() => new Date());
    const dailyMenuQuery = useQuery({
        queryKey: ["daily-menu", "today"],
        queryFn: fetchTodayDailyMenu,
    });
    const today = new Date().toLocaleDateString("sk-SK", { weekday: "long", year: "numeric", month: "numeric", day: "numeric" });
    const capitalizedToday = today.charAt(0).toUpperCase() + today.slice(1);
    const dailyMenuItems = dailyMenuQuery.data?.items || [];
    const showWeekendMessage = dailyMenuQuery.data && dailyMenuQuery.data.isWorkingDay === false;
    const isDailyMenuActive = isDailyMenuAvailable(currentTime);
    const dailyMenuStatus = isDailyMenuActive ? "AKTUÁLNE PLATNÉ" : "AKTUÁLNE NEDOSTUPNÉ";
    const dailyMenuStatusColor = isDailyMenuActive ? "text-green-400" : "text-red-400";
    const dailyMenuStatusDotColor = isDailyMenuActive ? "bg-green-400" : "bg-red-400";

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setCurrentTime(new Date());
        }, 30000);

        return () => window.clearInterval(intervalId);
    }, []);

    return (
        <section id="daily-menu" className="flex w-full flex-col gap-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                    <p className="mb-3 flex items-center gap-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.22em] 
                    text-primary before:block before:h-0.5 before:w-8 before:bg-primary">
                        Obedné špeciály
                    </p>
                    <h2 className="poppins text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] text-white">
                        Denné <em className="italic text-primary">menu</em>
                    </h2>
                </div>

                <div className="flex flex-col gap-1 lg:items-end">
                    <div className={`flex items-center gap-2 font-sans text-[0.6rem] font-bold uppercase tracking-[0.2em] ${dailyMenuStatusColor}`}>
                        <span className={`h-1.5 w-1.5 animate-ping rounded-full ${dailyMenuStatusDotColor}`} />
                        {dailyMenuStatus}
                    </div>
                    {/* <p className="font-sans text-[0.6rem] font-medium uppercase tracking-[0.1em] text-white/30">
                        10:30 – 14:00 · Hlavné jedlo + príloha
                    </p> */}
                    <h6 className="poppins text-[0.85rem] italic text-white/25">{capitalizedToday}</h6>
                </div>
            </div>

            {dailyMenuQuery.isLoading && (
                <p className="font-sans text-sm text-white/35">Načítavam denné menu...</p>
            )}

            {dailyMenuQuery.isError && (
                <p className="border border-red-400/30 bg-red-950/20 px-4 py-3 font-sans text-sm text-red-100">
                    Nepodarilo sa načítať denné menu. Skúste to prosím znovu neskôr.
                </p>
            )}

            {showWeekendMessage && (
                <p className="font-sans text-sm text-white/35">
                    Denné menu je dostupné iba počas pracovných dní.
                </p>
            )}

            {!dailyMenuQuery.isLoading && !dailyMenuQuery.isError && dailyMenuItems.length > 0 && (
                <div className="grid grid-cols-1 gap-px overflow-hidden bg-white/5 sm:grid-cols-2 xl:grid-cols-5">
                    {dailyMenuItems.map((item, index) => (
                        <article
                            key={item.id}
                            className="group relative flex min-h-full flex-col overflow-hidden bg-surface-dark transition hover:bg-primary/5 before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-0 before:bg-primary before:transition-all hover:before:h-0.5"
                        >
                            <DailyMenuImage item={item} />

                            <div className="flex flex-1 flex-col gap-3 p-5">
                                <p className="poppins text-sm italic text-primary/45">
                                    Menu č. {index + 1}
                                </p>

                                <div className="flex flex-1 flex-col gap-3">
                                    <div className="flex flex-col gap-1">
                                        <span className="font-sans text-[0.52rem] font-bold uppercase tracking-[0.18em] text-text-muted">
                                            Hlavné jedlo
                                        </span>
                                        <h3 className="poppins text-[0.95rem] leading-tight text-white">
                                            {item.mainDish.name}
                                        </h3>
                                    </div>

                                    {item.sideDish && (
                                        <>
                                            <span className="h-px w-6 bg-white/10" />

                                            <div className="flex flex-col gap-1">
                                                <span className="font-sans text-[0.52rem] font-bold uppercase tracking-[0.18em] text-text-muted">
                                                    Príloha
                                                </span>
                                                <p className="poppins text-[0.95rem] leading-tight text-white">
                                                    {item.sideDish.name}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="mt-auto flex flex-col items-baseline justify-between gap-3 border-t border-white/10 pt-3">
                                    <span className="poppins text-xl text-accent">
                                        {formatMenuPrice(item) || "N/A"}
                                    </span>
                                    <span className="font-sans text-xs text-white/35">
                                        V cene sú zahrnuté aj malá polievka a čapovaný nápoj Vášho výberu.
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {!dailyMenuQuery.isLoading && !dailyMenuQuery.isError && !showWeekendMessage && dailyMenuItems.length === 0 && (
                <p className="font-sans text-sm text-white/35">
                    Denné menu na dnešný deň zatiaľ nie je nastavené.
                </p>
            )}

            {!showWeekendMessage && (
                <div className="flex flex-col gap-3 border-t border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-sans text-sm leading-6 text-white/25">
                        <strong className="font-semibold text-white/40">
                            Denné menu</strong> platí iba počas obedňajších hodín: od <strong className="font-semibold text-white/40">10:30</strong> až <strong className="font-semibold text-white/40">14:00</strong>.
                    </p>
                </div>
            )}

        </section>
    );
}

export default DailyMenu;
