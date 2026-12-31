import { ROLE_CONFIG } from "@/data/event";
import useAuth from "@/hooks/useAuth";
import { CalendarPlus, CalendarX2, FileWarning, RotateCcw, SearchX } from "lucide-react";
import { NavLink, useSearchParams } from "react-router";

export default function EmptyEvent({ eventsData }) {
    const { data } = useAuth()
    const [searchParams, setSearchParams] = useSearchParams()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"
    const roleMeta = ROLE_CONFIG[role] ?? ROLE_CONFIG.attendee

    const name = searchParams.get("name")?.trim() ?? ""
    const eventStatus = searchParams.get("eventStatus") ?? "all"
    const hasActiveFilter = Boolean(name) || (eventStatus && eventStatus !== "all")

    const currentPage = eventsData?.currentPage ?? (Number(searchParams.get("page")) || 1)
    const totalPages = eventsData?.totalPages ?? 0
    const totalEvents = eventsData?.totalEvents ?? 0
    const isOutOfRangePage = totalPages > 0 ? currentPage > totalPages : currentPage > 1 && totalEvents > 0

    function goToFirstPage() {
        setSearchParams(prev => {
            prev.set("page", 1)
            return prev
        })
    }

    function clearFilters() {
        setSearchParams(prev => {
            prev.delete("name")
            prev.delete("eventStatus")
            prev.set("page", 1)
            return prev
        })
    }

    if (isOutOfRangePage) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                    <FileWarning className="h-7 w-7" aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    Page {currentPage} doesn&apos;t exist
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                    There {totalPages === 1 ? "is" : "are"} only {totalPages} {totalPages === 1 ? "page" : "pages"} of events available.
                </p>

                <button
                    type="button"
                    onClick={goToFirstPage}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Go to page 1
                </button>
            </div>
        )
    }

    if (hasActiveFilter) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                    <SearchX className="h-7 w-7" aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    No matching events
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                    No events match your current search or status filter. Try adjusting or clearing them.
                </p>

                <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear filters
                </button>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                <CalendarX2 className="h-7 w-7" aria-hidden="true" />
            </span>

            <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {roleMeta.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                {roleMeta.emptyDescription}
            </p>

            {(
                roleMeta.showCreateButton && (
                    <NavLink
                        to="/dashboard/add-event"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                    >
                        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        Create your first event
                    </NavLink>
                )
            )}
        </div>
    )
}
