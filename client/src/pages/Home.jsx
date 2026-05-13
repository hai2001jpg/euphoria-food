import Button from "@/components/ui/Button";
import Menu from "@/pages/Menu";
import Stats from "@/layout/Stats";
import { Link } from "react-router-dom";
import Reviews from "./Reviews";
import Gallery from "./Gallery";
import Contact from "./Contact";

const Home = () => {
    return (
        <main className="">
            {/* hero section */}
            <section id="hero" className="hero relative justify-center w-full overflow-hidden flex flex-col h-screen scroll-mt-28">
                {/* background blur */}
                <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-transparent" />
                <div className="absolute left-0 top-1/2 h-96 w-1/2 -translate-y-1/2 rounded-full bg-black/45 blur-3xl" />
                {/* hero section */}
                <div className="relative z-10 w-fit px-25 flex flex-col gap-4">
                    <div className="flex flex-row gap-2 items-center">
                        <div className="w-8 h-0.5 bg-primary"></div>
                        <p className="font-sans text-xs text-primary tracking-widest">VIETNAMSKÉ BISTRO</p>
                    </div>

                    <h1 className="poppins text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] text-white italic text-pretty w-full sm:max-w-3xl">
                        CHUŤ VIETNAMU PRIAMO V SRDCI KOŠÍC.
                    </h1>
                    <p className="inter text-lg text-white/70 text-pretty w-full sm:max-w-3xl">
                        Objavte autentické vietnamské chute s moderným nádychom v našom útulnom bistre v srdci Košíc.
                        Vychutnajte si čerstvé jedlá, ktoré prinášajú pravú chuť Vietnamu na Slovensko.
                    </p>
                    <div className="flex flex-row gap-8 mt-4">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-muted font-mono text-xs">OTVÁRACIE HODINY</h3>
                            <p className="text-white/90 font-sans text-md">
                                Po - Ne . 9:00 - 21:00
                            </p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-muted font-mono text-xs">ADRESA</h3>
                            <p className="text-white/90 font-sans text-md">Nám. Osloboditeľov 22, Košice</p>
                        </div>
                    </div>

                    <Link to="#menu" className="bg-primary text-secondary text-lg font-sans px-6 py-3 mt-4 w-fit
                            hover:bg-primary-dark transition duration-300 cursor-pointer uppercase"
                    >Prejsť na menu</Link>
                </div>
            </section>
            <Stats />
            <Menu />
            <Gallery />
            <Reviews />
            <Contact />

            
        </main>
    )
}
export default Home;
