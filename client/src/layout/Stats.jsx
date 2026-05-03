import { useQuery } from "@tanstack/react-query";

function Stats() {
    const { data: googleLocalRating, isLoading, error } = useQuery({
        queryKey: ["googleLocalRating"],
        queryFn: async () => {
            const response = await fetch("/api/google-rating");

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch Google Local rating.");
            }

            const payload = await response.json();
            return payload.data;
        },
        refetchOnWindowFocus: false,
    });

    return ( 
            <section className="w-full bg-primary-dark px-4 py-8 sm:px-6 sm:py-10 lg:px-25 lg:py-12.5">
                <div className="mx-auto grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex min-h-44 flex-col gap-3 bg-primary p-6 sm:p-8">
                        <h2 className="poppins text-[clamp(2rem,6vw,4rem)] leading-none font-bold">50+</h2>
                        <h3 className="mt-auto font-sans text-[clamp(0.875rem,2vw,1.25rem)] leading-tight">JEDÁL V MENU</h3>
                    </div>
                    <div className="flex min-h-44 flex-col gap-3 bg-primary p-6 sm:p-8">
                        <h2 className="poppins text-[clamp(2rem,6vw,4rem)] leading-none font-bold">7x</h2>
                        <h3 className="mt-auto font-sans text-[clamp(0.875rem,2vw,1.25rem)] leading-tight">OTVORENÉ TÝŽDENNE</h3>
                    </div>
                    <div className="flex min-h-44 flex-col gap-3 bg-primary p-6 sm:p-8">
                        <h2 className="poppins flex items-center gap-2 text-[clamp(2rem,6vw,4rem)] leading-none font-bold">
                            {isLoading ? "Načítavám..." : error ? "Chyba" : googleLocalRating ? googleLocalRating.restaurant.rating : "N/A"}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="size-5 sm:size-6"
                                viewBox="0 0 16 16"
                            >
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                            </svg>
                        </h2>
                        <h3 className="mt-auto font-sans text-[clamp(0.875rem,2vw,1.25rem)] leading-tight">HODNOTENIE GOOGLE</h3>
                    </div>
                    <div className="flex min-h-44 flex-col gap-3 bg-primary p-6 sm:p-8">
                        <div className="poppins flex flex-wrap items-center gap-x-8 gap-y-2 text-[clamp(1.375rem,4vw,2rem)] leading-none font-bold">
                            <a href="https://wolt.com/sk/svk/kosice/restaurant/euphoria-ke"> <h2>Wolt</h2></a>
                            <a href="https://food.bolt.eu/sk-sk/401-kosice/p/22841-euphoria/"><h2>Bolt</h2></a>
                            <a href="https://www.bistro.sk/restauracia/euphoria"> <h2>Bistro.sk</h2></a>
                        </div>
                        <h3 className="mt-auto font-sans text-[clamp(0.875rem,2vw,1.25rem)] leading-tight">DONÁŠKA</h3>
                    </div>
                </div>
            </section>
     );
}

export default Stats;