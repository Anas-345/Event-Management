import { useSearchParams } from "react-router"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function EventPagination({ eventsData }) {
    const [searchParams, setSearchParams] = useSearchParams()
    const currentPage = eventsData?.currentPage ?? Math.max(1, Number(searchParams.get("page")) || 1)
    const totalPages = eventsData?.totalPages
    const limit = eventsData?.limit ?? Math.max(1, Number(searchParams.get("limit")) || 10)

    const isFirstPage = !eventsData?.hasPreviousPage
    const isLastPage = !eventsData?.hasNextPage

    function goToPage(nextPage) {
        setSearchParams(prev => {
            prev.set("page", nextPage)
            if (!prev.get("limit")) prev.set("limit", limit)
            return prev
        })
    }

    return (
        <div className="flex items-center justify-between rounded-2xl border border-black/5 bg-surface px-4 py-3 shadow-sm dark:border-white/10">
            <span className="text-xs font-medium text-text-secondary">
                Page {currentPage}
                {totalPages ? ` of ${totalPages}` : ""}
            </span>

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    disabled={isFirstPage}
                    onClick={() => goToPage(currentPage - 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-text-secondary transition hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-background disabled:hover:text-text-secondary"
                >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                </button>

                <button
                    type="button"
                    disabled={isLastPage}
                    onClick={() => goToPage(currentPage + 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>
        </div>
    )
}
