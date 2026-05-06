import { useState } from "react";
import { useQuery } from "@tanstack/react-query"
import DailyMenu from "@/layout/DailyMenu";
import { featuredMenu, menuTabs } from "@/lib/featuredMenu";
import { fetchMenuItems } from "@/lib/menuApi";
import { compareMenuItemIds } from "@/lib/menuSort";

const MENU_ITEMS_PER_PAGE = 9;

function formatPrice(price) {
    if (typeof price === "number") {
        return `${price.toFixed(2).replace(".", ",")} €`;
    }

    return price;
}

function Menu() {
    const [activeTab, setActiveTab] = useState("hlavne");
    const [currentPage, setCurrentPage] = useState(1);
    const menuQuery = useQuery({
        queryKey: ["menu"],
        queryFn: fetchMenuItems,
    });

    const apiMenu = [...(menuQuery.data || [])].sort((firstItem, secondItem) => {
        return compareMenuItemIds(firstItem.id, secondItem.id);
    }).reduce((itemsByCategory, item) => {
        if (!itemsByCategory[item.category]) {
            itemsByCategory[item.category] = [];
        }

        itemsByCategory[item.category].push(item);
        return itemsByCategory;
    }, {});

    const visibleMenu = apiMenu[activeTab]?.length ? apiMenu : featuredMenu;
    const activeMenuItems = visibleMenu[activeTab] || [];
    const totalPages = Math.max(1, Math.ceil(activeMenuItems.length / MENU_ITEMS_PER_PAGE));
    const currentMenuPage = Math.min(currentPage, totalPages);
    const pageStartIndex = (currentMenuPage - 1) * MENU_ITEMS_PER_PAGE;
    const paginatedMenuItems = activeMenuItems.slice(pageStartIndex, pageStartIndex + MENU_ITEMS_PER_PAGE);

    const goToPreviousPage = () => {
        setCurrentPage(Math.max(1, currentMenuPage - 1));
    };

    const goToNextPage = () => {
        setCurrentPage(Math.min(totalPages, currentMenuPage + 1));
    };

    const handleTabChange = (tabKey) => {
        setActiveTab(tabKey);
        setCurrentPage(1);
    };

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
                                onClick={() => handleTabChange(tab.key)}
                                className={`px-5 py-3 font-sans text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition 
                                    cursor-pointer ${index !== menuTabs.length - 1 ? "border-r border-white/10" : ""
                                    } ${activeTab === tab.key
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
                    {paginatedMenuItems.map((item) => (
                        <article
                            key={`${activeTab}-${item.id || item.name}`}
                            className="flex min-h-64 flex-col border-b border-white/6 p-6 transition hover:bg-primary/5 sm:p-8 xl:border-r"
                        >
                            {item.imageUrl && (
                                <img
                                    alt={item.name}
                                    className="mb-6 aspect-[4/3] w-full object-cover"
                                    src={item.imageUrl}
                                />
                            )}
                            <h3 className="poppins mb-3 text-[clamp(1.25rem,2vw,1.5rem)] text-white">
                                {item.name}
                            </h3>
                            <p className="mb-6 font-sans text-sm leading-7 text-white/40">
                                {item.description}
                            </p>
                            <div className="mt-auto">
                                <span className="poppins text-[clamp(1.05rem,1.8vw,1.25rem)] text-accent">
                                    {formatPrice(item.price)}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>

                {totalPages > 1 && (
                    <nav
                        aria-label="Stránkovanie menu"
                        className="flex flex-col items-center justify-between gap-4 border border-white/6 px-4 py-4 sm:flex-row sm:px-6"
                    >
                        <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-white/40">
                            Strana {currentMenuPage} z {totalPages}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <button
                                type="button"
                                onClick={goToPreviousPage}
                                disabled={currentMenuPage === 1}
                                className="border border-white/10 px-4 py-2 font-sans text-xs font-semibold tracking-[0.12em] uppercase 
                                text-white transition hover:bg-white/5 disabled:cursor-not-allowed disabled:text-white/25 
                                disabled:hover:bg-transparent"
                            >
                                Predchádzajúca
                            </button>
                            {Array.from({ length: totalPages }, (_, index) => {
                                const page = index + 1;

                                return (
                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() => setCurrentPage(page)}
                                        aria-current={currentMenuPage === page ? "page" : undefined}
                                        className={`min-w-10 border px-3 py-2 font-sans text-xs font-semibold transition ${currentMenuPage === page
                                            ? "border-primary bg-primary text-black"
                                            : "border-white/10 text-white/50 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                );
                            })}
                            {currentMenuPage < totalPages && (<button
                                type="button"
                                onClick={goToNextPage}
                                disabled={currentMenuPage === totalPages}
                                className="border border-white/10 px-4 py-2 font-sans text-xs font-semibold tracking-[0.12em] uppercase 
                                text-white transition hover:bg-white/5 disabled:cursor-not-allowed disabled:text-white/25 
                                disabled:hover:bg-transparent"
                            >
                                Ďalšia
                            </button>)}

                        </div>
                    </nav>
                )}

            </div>
        </section>
    );
}

export default Menu;
