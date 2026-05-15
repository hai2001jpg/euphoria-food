
const MENU_ITEMS_PER_PAGE = 9;

function MenuSkeletonGrid() {
    return (
        <div className="grid grid-cols-1 overflow-hidden border border-white/6 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
            {Array.from({ length: MENU_ITEMS_PER_PAGE }, (_, index) => (
                <article
                    key={index}
                    className="flex min-h-136 flex-col border-b border-white/6 p-6 sm:p-8 xl:border-r"
                >
                    <div className="mb-6 aspect-4/3 w-full animate-pulse bg-white/8" />
                    <div className="mb-3 h-7 w-3/4 animate-pulse bg-white/8" />
                    <div className="mb-2 h-4 w-full animate-pulse bg-white/8" />
                    <div className="mb-6 h-4 w-5/6 animate-pulse bg-white/8" />
                    <div className="mt-auto h-6 w-20 animate-pulse bg-white/8" />
                </article>
            ))}
        </div>
    );
}

export default MenuSkeletonGrid;