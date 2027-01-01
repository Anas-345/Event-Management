import { useNavigate } from "react-router";
import { ArrowLeft, RotateCw, ServerCrash } from "lucide-react";

export default function ServerError({ onRetry }) {
    const navigate = useNavigate()

    return (
        <div className="mx-auto w-full max-w-6xl pb-8">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-danger/10 text-danger shadow-sm">
                    <ServerCrash className="h-7 w-7" aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    Unable to load events
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                    The server seems to be unreachable or temporarily down. You can try again or go back to the previous page.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={onRetry}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                    >
                        <RotateCw className="h-4 w-4" aria-hidden="true" />
                        Retry
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-black/10 bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent dark:border-white/15"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Go back
                    </button>
                </div>
            </div>
        </div>
    )
}
