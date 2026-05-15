function DailyMenuSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-px overflow-hidden bg-white/5 sm:grid-cols-2 xl:grid-cols-5" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
                <article key={index} className="flex min-h-104 flex-col overflow-hidden bg-surface-dark">
                    <div className="h-36 animate-pulse bg-white/8" />
                    <div className="flex flex-1 flex-col gap-4 p-5">
                        <div className="h-4 w-20 animate-pulse bg-white/8" />
                        <div className="space-y-2">
                            <div className="h-3 w-24 animate-pulse bg-white/8" />
                            <div className="h-5 w-4/5 animate-pulse bg-white/8" />
                        </div>
                        <span className="h-px w-6 bg-white/10" />
                        <div className="space-y-2">
                            <div className="h-3 w-16 animate-pulse bg-white/8" />
                            <div className="h-5 w-3/5 animate-pulse bg-white/8" />
                        </div>
                        <div className="mt-auto space-y-3 border-t border-white/10 pt-3">
                            <div className="h-6 w-16 animate-pulse bg-white/8" />
                            <div className="h-4 w-full animate-pulse bg-white/8" />
                            <div className="h-4 w-2/3 animate-pulse bg-white/8" />
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default DailyMenuSkeleton;