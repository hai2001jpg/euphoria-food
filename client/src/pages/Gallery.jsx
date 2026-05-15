function GalleryImage({ src, alt, label, className, height, width }) {
    return (
        <figure className={`group relative overflow-hidden bg-secondary ${className}`}>
            <img
                src={src}
                alt={alt}
                height={height}
                loading="lazy"
                width={width}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 bg-linear-to-t from-black/80 
                to-transparent p-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/85">
                    {label}
                </span>
            </figcaption>
        </figure>
    );
}

function Gallery() {
    return (
        <section id="gallery" className="w-full bg-surface-dark px-4 py-8 sm:px-6 sm:py-10 lg:h-screen lg:max-h-screen lg:overflow-hidden lg:px-25 lg:py-12.5">
            <div className="mx-auto flex flex-col gap-8 lg:h-full lg:min-h-0">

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

                {/* bento grid photogallery */}
                <div className="grid auto-rows-[120px] grid-cols-2 gap-1 sm:auto-rows-[150px] 
                lg:min-h-0 lg:flex-1 lg:grid-cols-6 lg:grid-rows-6 lg:auto-rows-fr">
                    <GalleryImage
                        src="/assets/pho_ga.png"
                        alt="Pho kurací"
                        label="Pho kurací"
                        width="675"
                        height="845"
                        className="col-span-2 row-span-2 h-full w-full object-cover lg:col-start-1 
                        lg:col-end-3 lg:row-start-1 lg:row-end-5"
                    />

                    <GalleryImage
                        src="/assets/sushi.png"
                        alt="Ebi roll"
                        label="Ebi roll"
                        width="679"
                        height="849"
                        className="col-span-2 row-span-2 h-full w-full object-cover lg:col-start-3 
                        lg:col-end-5 lg:row-start-1 lg:row-end-3"
                    />

                    <GalleryImage
                        src="/assets/bun_bo_nam_bo.png"
                        alt="Bun bo nam bo"
                        label="Bun bo nam bo"
                        width="677"
                        height="846"
                        className="col-span-2 row-span-2 h-full w-full object-cover lg:col-start-3 
                        lg:col-end-5 lg:row-start-3 lg:row-end-7"
                    />

                    <GalleryImage
                        src="/assets/nem.png"
                        alt="Nem"
                        label="Nem"
                        width="676"
                        height="844"
                        className="col-span-2 row-span-2 h-full w-full object-cover lg:col-start-1 
                        lg:col-end-3 lg:row-start-5 lg:row-end-7"
                    />

                    <GalleryImage
                        src="/assets/interier.png"
                        alt="Interiér"
                        label="Interiér"
                        width="680"
                        height="848"
                        className="col-span-2 row-span-2 h-full w-full object-cover lg:col-start-5 lg:col-end-7 
                        lg:row-start-1 lg:row-end-5"
                    />

                    <div className="col-span-2 row-span-2 flex flex-col justify-between bg-secondary p-6 
                    lg:col-start-5 lg:col-end-7 lg:row-start-5 lg:row-end-7 lg:p-5">
                        <div className="flex flex-col gap-3 lg:gap-2">
                            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
                                Galéria
                            </p>

                            <h3 className="poppins text-2xl leading-tight text-white lg:text-xl">
                                Viac chutí, detailov a atmosféry z Euphorie.
                            </h3>

                            <p className="max-w-xs text-sm leading-6 text-white/45 lg:text-xs lg:leading-5">
                                Pozrite si kompletný výber jedál, sushi, polievok aj priestoru nášho bistra.
                            </p>
                        </div>

                        <a
                            href="https://www.instagram.com/euphoria.sk/"
                            className="mt-4 inline-flex w-fit items-center gap-2 bg-primary px-5 py-3 font-sans 
                            text-xs font-semibold uppercase tracking-[0.14em] text-black transition 
                            hover:bg-primary-dark lg:px-4 lg:py-2.5"
                        >
                            Zobraziť celú galériu
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Gallery;
