import ItemCard from "@/components/ui/ItemCard";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query"
import DailyMenu from "@/layout/DailyMenu";

const menuTabs = [
    { key: "hlavne", label: "Hlavné" },
    { key: "polievky", label: "Polievky" },
    { key: "sushi", label: "Sushi" },
];

const featuredMenu = {
    polievky: [
        {
            name: "Phở Bò",
            description: "Hovädzia polievka s ryžovými rezancami, klíčkami, čerstvými bylinkami a chilli.",
            price: "od 6,70 €",
        },
        {
            name: "Phở Gà",
            description: "Kurací vývar s ryžovými rezancami, zelenou cibuľkou a aromatickými koreninami.",
            price: "od 6,20 €",
        },
        {
            name: "Ostrokyslá polievka",
            description: "Polievka s kuracím mäsom, hubami, rajčinami a vajíčkami.",
            price: "od 3,50 €",
        },
        {
            name: "Bambusová polievka",
            description: "Polievka s ryžovými rezancami, bambusovými výhonkami, bravčovými mäsovými guličkami a hubami",
            price: "3,50 €",
        },
        {
            name: "Tom Yum",
            description: "Thajská pikantná polievka s mäsom Vášho výberu, citronelou a kafírovou limetkou.",
            price: "od 3,50 €",
        },
    ],
    hlavne: [
        {
            name: "Pad Thai",
            description: "Wok rezance s vajíčkom, arašidmi, klíčkami a tamarindovou omáčkou.",
            price: "od 10,50 €",
        },
        {
            name: "Orange Chicken",
            description: "Chrumkavé kuracie kúsky v sladkokyslej pomarančovej glazúre.",
            price: "od 11,00 €",
        },
        {
            name: "Udon rezance",
            description: "Silné udon rezance s mäsom Vášho výberu, zeleninou a pikantnou omáčkou.",
            price: "od 13,50 €",
        },
        {
            name: "Krevetové Kari",
            description: "Čerstvé krevety v červenom kari s kokosovým mliekom a ryžou jazmínovou.",
            price: "od 13,00 €",
        },
    ],
    sushi: [
        {
            name: "Sushi Set Euphoria",
            description: "Výber 16 kusov sushi – losos, tuniak, krevety a avokádo.",
            price: "od 18,00 €",
        },
        {
            name: "Losos Nigiri (6 ks)",
            description: "Ručne formované nigiri s čerstvým lososom a wasabi.",
            price: "od 9,00 €",
        },
        {
            name: "California Roll (8 ks)",
            description: "Krab, avokádo, uhorka, tobiko. Klasika v luxusnom prevedení.",
            price: "od 10,00 €",
        },
        {
            name: "Spicy Tuna Roll (8 ks)",
            description: "Čerstvý tuniak, šriracha majonéza, uhorka, sezam.",
            price: "od 11,00 €",
        },
        {
            name: "Maki Mix (12 ks)",
            description: "Výber makiček – losos, tuniak, zelenina. Ideálne pre dvoch.",
            price: "od 12,00 €",
        },
    ],
};

function Menu() {
    const [activeTab, setActiveTab] = useState("hlavne");


    return ( 
        <section id="menu" className="flex flex-col items-center gap-8 bg-secondary px-4 py-10 scroll-mt-28 sm:px-6 lg:px-25 lg:py-12.5">
            <DailyMenu />
            {/* full menu */}
            <div className="mt-8 flex w-full flex-col gap-8 lg:mt-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    {/* title */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="h-0.5 w-8 bg-primary" />
                            <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                                Čo ponúkame
                            </p>
                        </div>
                        <h2 className="poppins text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] text-white">
                            Naše <em className="italic text-primary">menu</em>
                        </h2>
                    </div>

                    {/* menu tabs */}
                    <div className="flex flex-wrap overflow-hidden border border-white/10">
                        {menuTabs.map((tab, index) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveTab(tab.key)}
                                className={`px-5 py-3 font-sans text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition cursor-pointer ${
                                    index !== menuTabs.length - 1 ? "border-r border-white/10" : ""
                                } ${
                                    activeTab === tab.key
                                        ? "bg-primary text-black"
                                        : "bg-transparent text-white/40 hover:bg-white/5 hover:text-white"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* menu items */}
                <div className="grid grid-cols-1 overflow-hidden border border-white/6 sm:grid-cols-2 xl:grid-cols-3">
                    {featuredMenu[activeTab].map((item) => (
                        <article
                            key={`${activeTab}-${item.name}`}
                            className="flex min-h-64 flex-col border-b border-white/6 p-6 transition hover:bg-primary/5 sm:p-8 xl:border-r"
                        >
                            <h3 className="poppins mb-3 text-[clamp(1.25rem,2vw,1.5rem)] text-white">
                                {item.name}
                            </h3>
                            <p className="mb-6 font-sans text-sm leading-7 text-white/40">
                                {item.description}
                            </p>
                            <div className="mt-auto">
                                <span className="poppins text-[clamp(1.05rem,1.8vw,1.25rem)] text-accent">
                                    {item.price}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
     );
}

export default Menu;
