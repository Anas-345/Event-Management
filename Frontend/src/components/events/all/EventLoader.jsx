export default function EventLoader({ count = 6 }) {
    return (
        <div
            role="status"
            aria-label="Loading events"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
            <span className="sr-only">Loading events…</span>

            {Array.from({ length: count }).map((_, index) => (
                <article
                    key={index}
                    aria-hidden="true"
                    className="flex flex-col justify-between rounded-2xl border border-black/5 bg-surface p-5 shadow-sm dark:border-white/10"
                >
                    <div className="animate-pulse">
                        <div className="flex items-center justify-between gap-2">
                            <span className="h-5 w-18 rounded-full bg-primary/15" />
                            <span className="h-4 w-20 rounded-md bg-accent/80 dark:bg-white/10" />
                        </div>

                        <div className="mt-3.5 h-6 w-3/4 rounded-lg bg-foreground/10" />
                        <div className="mt-2.5 space-y-2">
                            <div className="h-3.5 w-full rounded-md bg-accent/80 dark:bg-white/10" />
                            <div className="h-3.5 w-5/6 rounded-md bg-accent/80 dark:bg-white/10" />
                        </div>

                        <div className="mt-4 space-y-2.5 border-t border-black/5 pt-4 dark:border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-primary/20" />
                                <span className="h-3.5 w-40 rounded-md bg-accent/80 dark:bg-white/10" />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-primary/20" />
                                <span className="h-3.5 w-20 rounded-md bg-accent/80 dark:bg-white/10" />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-primary/20" />
                                <span className="h-3.5 w-44 rounded-md bg-accent/80 dark:bg-white/10" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 animate-pulse border-t border-black/5 pt-4 dark:border-white/10">
                        <div className="h-8 w-full rounded-lg bg-accent/80 dark:bg-white/10" />
                    </div>
                </article>
            ))}
        </div>
    )
}
