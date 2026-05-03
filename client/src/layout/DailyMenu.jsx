function DailyMenu() {
    const today = new Date().toLocaleDateString("sk-SK", { weekday: "long", year: "numeric", month: "numeric", day: "numeric" });
    const capitalizedToday = today.charAt(0).toUpperCase() + today.slice(1);    

    return ( 
        <div className="flex flex-col sm:flex-row w-full justify-between gap-1">
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <span className="h-0.5 w-8 bg-primary" />
                    <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                        Od 10:00 - 14:00
                    </p>
                </div>
                <h2 className="poppins text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] text-white">
                    Denné <em className="italic text-primary">menu</em>
                </h2>
            </div>
            <h6 className="mt-auto poppins text-[clamp(0.875rem,1.8vw,1rem)] text-white/75">{capitalizedToday}</h6>
        </div>
     );
}

export default DailyMenu;