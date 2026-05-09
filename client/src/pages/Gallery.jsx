function Gallery() {
    return (
        <section id="gallery" className="w-full bg-surface-dark px-4 py-8 sm:px-6 sm:py-10 lg:px-25 lg:py-12.5">
            <div className="mx-auto flex flex-col gap-8">

                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <span className="h-0.5 w-8 bg-primary" />
                        <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                            Fotogaléria
                        </p>
                    </div>
                    <h2 className="poppins text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] text-white">
                        Záblesky <em className="italic text-primary">Euphorie</em>
                    </h2>
                </div>

            </div>
        </section>
    );
}

export default Gallery;