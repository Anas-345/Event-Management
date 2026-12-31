import { LoaderCircle } from "lucide-react"

export default function PageLoader({ label = "Loading..." }) {
    return (
        <div
            className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3 px-4"
            role="status"
            aria-label={label}
        >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-primary/15">
                <LoaderCircle className="h-6 w-6 animate-spin" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-text-secondary">{label}</p>
        </div>
    )
}
