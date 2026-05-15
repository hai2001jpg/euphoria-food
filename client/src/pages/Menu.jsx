import { useState } from "react";
import { useQuery } from "@tanstack/react-query"
import SearchBar from "@/components/ui/SearchBar";
import DailyMenu from "@/layout/DailyMenu";
import { menuTabs } from "@/lib/featuredMenu";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchMenuItems } from "@/lib/menuApi";
import { compareMenuItemIds } from "@/lib/menuSort";
import { Link, useSearchParams } from "react-router-dom";
import MenuSkeletonGrid from "../components/skeletons/MenuSkeletonGrid";

const MENU_ITEMS_PER_PAGE = 9;
const DEFAULT_MENU_TAB = menuTabs[0]?.key || "hlavne";

function getMenuTabKey(tabKey) {
    return menuTabs.some((tab) => tab.key === tabKey) ? tabKey : DEFAULT_MENU_TAB;
}

function formatPrice(price) {
    if (typeof price === "number") {
        return `${price.toFixed(2).replace(".", ",")} €`;
    }

    return price;
}

function Menu() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 300).trim();
    const isSearching = debouncedSearchTerm.length > 0;
    const activeTab = getMenuTabKey(searchParams.get("category"));
    const menuQuery = useQuery({
        queryKey: ["menu", debouncedSearchTerm],
        queryFn: () => fetchMenuItems({ search: debouncedSearchTerm }),
    });

    const apiMenuItems = [...(menuQuery.data || [])].sort((firstItem, secondItem) => {
        return compareMenuItemIds(firstItem.id, secondItem.id);
    });
    const apiMenu = apiMenuItems.reduce((itemsByCategory, item) => {
        if (!itemsByCategory[item.category]) {
            itemsByCategory[item.category] = [];
        }

        itemsByCategory[item.category].push(item);
        return itemsByCategory;
    }, {});

    const visibleMenu = !isSearching && apiMenu[activeTab]?.length ? apiMenu : [];
    const activeMenuItems = isSearching ? apiMenuItems : visibleMenu[activeTab] || [];
    const totalPages = Math.max(1, Math.ceil(activeMenuItems.length / MENU_ITEMS_PER_PAGE));
    const currentMenuPage = Math.min(currentPage, totalPages);
    const pageStartIndex = (currentMenuPage - 1) * MENU_ITEMS_PER_PAGE;
    const paginatedMenuItems = activeMenuItems.slice(pageStartIndex, pageStartIndex + MENU_ITEMS_PER_PAGE);
    const showMenuLoadingState = menuQuery.isLoading;
    const showEmptySearchState = isSearching && !menuQuery.isLoading && !menuQuery.isError && activeMenuItems.length === 0;

    const goToPreviousPage = () => {
        setCurrentPage(Math.max(1, currentMenuPage - 1));
    };

    const goToNextPage = () => {
        setCurrentPage(Math.min(totalPages, currentMenuPage + 1));
    };

    const handleTabChange = (tabKey) => {
        setSearchParams((params) => {
            const nextParams = new URLSearchParams(params);
            nextParams.set("category", tabKey);
            return nextParams;
        });
        setCurrentPage(1);
    };

    const handleSearchChange = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const clearSearch = () => {
        setSearchTerm("");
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

                    <div className="flex w-full flex-col gap-4 lg:w-auto lg:flex-row lg:items-start lg:justify-end mt-auto">
                        <SearchBar
                            className="lg:w-72"
                            isLoading={menuQuery.isFetching && searchTerm.trim().length > 0}
                            label="Hľadať v menu"
                            onChange={handleSearchChange}
                            onClear={clearSearch}
                            placeholder="Pho Bo, maki losos a viac"
                            value={searchTerm}
                        />

                        {/* menu tabs */}
                        {!isSearching && (
                            <div className="flex flex-wrap overflow-hidden border border-white/10 lg:mt-7">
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
                        )}
                    </div>
                </div>

                {isSearching && (
                    <p className="font-sans text-sm text-white/40">
                        Výsledky vyhľadávania "{debouncedSearchTerm}" ({activeMenuItems.length})
                    </p>
                )}

                {/* menu items */}
                {showMenuLoadingState ? (
                    <>
                        <p className="sr-only">Načítavam menu...</p>
                        <MenuSkeletonGrid />
                    </>
                ) : showEmptySearchState ? (
                    <div className="border border-white/6 px-6 py-10 text-center font-sans text-sm text-white/40">
                        Nenašli sa žiadne položky podľa zadaného názvu.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 overflow-hidden border border-white/6 sm:grid-cols-2 xl:grid-cols-3">
                        {paginatedMenuItems.map((item) => (
                            <Link to={`/menu/${encodeURIComponent(item.id)}`}
                                key={`${isSearching ? "search" : activeTab}-${item.id || item.name}`}
                                className="flex min-h-64 flex-col border-b border-white/6 p-6 transition hover:bg-primary/5 
                                sm:p-8 xl:border-r"
                            >
                                {item.imageUrl && (
                                    <img
                                        alt={item.name}
                                        className="mb-6 aspect-4/3 w-full object-cover"
                                        height="600"
                                        loading="lazy"
                                        src={item.imageUrl}
                                        width="800"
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
                            </Link>
                        ))}
                    </div>
                )}

                {!showMenuLoadingState && !showEmptySearchState && totalPages > 1 && (
                    <nav
                        aria-label="Stránkovanie menu"
                        className="flex flex-col items-center justify-between gap-4 border border-white/6 px-4 py-4 sm:flex-row sm:px-6"
                    >
                        <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-white/40">
                            Strana {currentMenuPage} z {totalPages}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            {currentMenuPage > 1 && (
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
                            )}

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
