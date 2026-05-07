import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMenuItem } from "@/lib/menuApi";
import { menuTabs } from "../lib/featuredMenu";

function formatPrice(price) {
    return `${Number(price).toFixed(2).replace(".", ",")} €`;
}

function getCategoryLabel(category) {
    return menuTabs.find((tab) => tab.key === category)?.label || category;
}

function MenuItemDetail() {
    const { id } = useParams();

    const menuItemQuery = useQuery({
        queryKey: ["menu-item", id],
        queryFn: () => fetchMenuItem(id),
        enabled: Boolean(id),
    });

    if (menuItemQuery.isLoading) {
        return <main className="bg-secondary px-4 py-32 text-white">Načítavam...</main>;
    }

    if (menuItemQuery.isError) {
        return <main className="bg-secondary px-4 py-32 text-white">Nepodarilo sa načítať položku.</main>;
    }

    const item = menuItemQuery.data;

    return (
        <main className="bg-secondary px-4 py-32 text-white sm:px-6 lg:px-25">
            <Link to="/menu" className="font-sans text-sm text-primary flex flex-row items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-left-fill" viewBox="0 0 16 16">
                    <path d="m3.86 8.753 5.482 4.796c.646.566 1.658.106 1.658-.753V3.204a1 1 0 0 0-1.659-.753l-5.48 4.796a1 1 0 0 0 0 1.506z" />
                </svg>
                Späť na menu
            </Link>

            <section className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
                {item.imageUrl && (
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="aspect-[4/3] w-full object-cover"
                    />
                )}

                <div>
                    <div className="flex items-center gap-1">
                        <span className="h-0.5 w-8 bg-primary" />
                        <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                            {getCategoryLabel(item.category)}
                        </p>
                    </div>
                    <h1 className="poppins mt-3 text-[clamp(2.4rem,5vw,4.5rem)] leading-tight">
                        {item.name}
                    </h1>

                    <p className="mt-6 font-sans text-base leading-8 text-white/55 text-pretty">
                        {item.description}
                    </p>

                    <p className="poppins mt-8 text-2xl text-accent">
                        {formatPrice(item.price)}
                    </p>

                    <div className="mt-10 grid gap-8 sm:grid-cols-2">
                        {item.ingredients && item.ingredients.length > 0 && (
                            <div>
                                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                                    Ingrediencie
                                </h2>
                                <ul className="mt-4 space-y-2 text-white/70">
                                    {(item.ingredients || []).map((ingredient) => (
                                        <li key={ingredient}>{ingredient}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {item.alergens && item.alergens.length > 0 && (
                            <div>
                                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                                    Alergény
                                </h2>
                                <ul className="mt-4 space-y-2 text-white/70">
                                    {(item.alergens || []).map((alergen) => (
                                        <li key={alergen}>{alergen}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                    </div>
                </div>
            </section>
        </main>
    );
}

export default MenuItemDetail;
