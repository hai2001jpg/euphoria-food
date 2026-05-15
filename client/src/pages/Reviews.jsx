import StarRating from "@/components/ui/StarRating";
import useReviews from "@/hooks/useReviews";

function ReviewsSkeletonGrid() {
    return (
        <div className="grid gap-4 md:grid-cols-3" aria-hidden="true">
            {Array.from({ length: 3 }, (_, index) => (
                <article key={index} className="flex min-h-64 flex-col gap-4 border border-white/10 bg-white/3 p-6">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 animate-pulse rounded-full bg-white/8" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 w-32 animate-pulse bg-white/8" />
                            <div className="h-3 w-24 animate-pulse bg-white/8" />
                        </div>
                    </div>
                    <div className="h-4 w-28 animate-pulse bg-white/8" />
                    <div className="mt-auto space-y-2">
                        <div className="h-4 w-full animate-pulse bg-white/8" />
                        <div className="h-4 w-5/6 animate-pulse bg-white/8" />
                        <div className="h-4 w-2/3 animate-pulse bg-white/8" />
                    </div>
                </article>
            ))}
        </div>
    );
}

function Reviews() {
    const {
        data: googleMapsReviews,
        isLoading,
        error
    } = useReviews();

    const reviews = googleMapsReviews?.reviews || [];
    const totalReviews = googleMapsReviews?.placeInfo?.reviews;
    const avgRating = googleMapsReviews?.placeInfo?.rating;

    return (
        <section id="reviews" className="w-full bg-surface-dark px-4 py-8 sm:px-6 sm:py-10 lg:px-25 lg:py-12.5">
            <div className="mx-auto flex flex-col gap-8">

                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="h-0.5 w-8 bg-primary" />
                            <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                                Čo hovoria naši zákazníci
                            </p>
                        </div>
                        <h2 className="poppins text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] text-white">
                            Google <em className="italic text-primary">recenzie</em>
                        </h2>
                    </div>
                    <div className="flex flex-col items-start sm:items-center mt-auto">
                        {avgRating && (
                            <div className="flex items-end gap-1">
                                <h2 className="font-poppins text-[clamp(1.5rem,3.5vw,3rem)] font-bold leading-none text-primary">
                                    {avgRating}
                                </h2>
                                {totalReviews && (
                                    <p className="pb-1 text-sm font-normal leading-none text-white/50">
                                        ({totalReviews})
                                    </p>
                                )}
                            </div>
                        )}

                        {avgRating && (<StarRating rating={avgRating} />)}
                    </div>
                </div>

                {isLoading && (
                    <>
                        <p className="sr-only">Načítavam recenzie...</p>
                        <ReviewsSkeletonGrid />
                    </>
                )}

                {error && (
                    <p className="font-sans text-sm text-red-500">Nepodarilo sa načítať Google recenzie.</p>
                )}

                {!isLoading && !error && reviews.length === 0 && (
                    <p className="font-sans text-sm text-white/50">
                        Nie sú dostupné žiadne recenzie.
                    </p>
                )}

                {!isLoading && !error && reviews.length > 0 && (
                    <div className="grid md:grid-cols-3 gap-4">
                        {reviews.map((review) => (
                            <article key={review.reviewId || `${review.user?.name}-${review.date}`}
                                className="flex min-h-32 flex-col border border-white/10 bg-white/3 p-6 gap-2">
                                <div className="flex items-center gap-4">
                                    {review.user?.thumbnail && (
                                        <img
                                            src={review.user.thumbnail}
                                            alt={review.user.name}
                                            className="h-12 w-12 rounded-full object-cover"
                                            height="48"
                                            loading="lazy"
                                            width="48"
                                        />
                                    )}

                                    <div>
                                        <h3 className="font-sans text-sm font-semibold text-white">
                                            {review.user?.name || "Google používateľ"}
                                        </h3>
                                        <p className="font-sans text-xs text-white/40">
                                            {review.date || review.isoDate}
                                        </p>
                                    </div>
                                </div>
                                <div className="">
                                    <StarRating rating={review.rating} />
                                </div>

                                <p className="font-sans text-sm leading-7 text-white/50 mt-auto">
                                    {review.snippet.length > 0 ? `${review.snippet}` : "Bez popisu hodnotenia"}
                                </p>
                            </article>
                        ))}
                    </div>
                )}

                <span className="h-px w-full bg-white/10" />

                <a href="https://www.google.com/maps/place/Euphoria+Bistro/@48.7175861,21.2616732,15z/data=!4m8!3m7!1s0x473ee1ae52b09959:0xfe8e9ab2e0102c1d!8m2!3d48.717697!4d21.2615786!9m1!1b1!16s%2Fg%2F11my1p4m2m?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D"
                    className="bg-primary text-secondary text-md font-sans px-6 py-3 w-fit hover:bg-primary-dark 
                    transition duration-300 cursor-pointer uppercase sm:self-start self-center font-semibold"
                    rel="noreferrer"
                    target="_blank"
                    title="Google Maps Reviews">
                    Zobraziť všetky recenzie
                </a>
            </div>
        </section>
    );
}

export default Reviews;
