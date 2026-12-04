import { useState } from "react"
import { NavLink } from "react-router"
import useAuth from "@/hooks/useAuth"
import { fieldClass } from "@/components/ui/inputFieldStyle"
import {
    CalendarClock,
    CalendarDays,
    CalendarPlus,
    CalendarX2,
    CheckCircle2,
    Clock,
    Edit3,
    MapPin,
    Search,
    ShieldCheck,
    Sparkles,
    Trash2,
    UserCheck,
    Users,
    XCircle,
} from "lucide-react"

const SAMPLE_EVENTS = [
    {
        id: "1",
        name: "Design Systems Summit",
        description:
            "A full-day workshop exploring scalable design tokens, accessible component APIs, and cross-team collaboration.",
        location: "Convention Center, Hall B",
        capacity: 150,
        status: "pending",
        organizerName: "Anas Munir",
        startTime: "2026-12-14T10:00:00Z",
        duration: 180,
    },
    {
        id: "2",
        name: "Frontend Performance Lab",
        description:
            "Hands-on deep dive into Core Web Vitals, bundle optimization, and modern rendering patterns in React.",
        location: "Tech Hub Auditorium",
        capacity: 80,
        status: "pending",
        organizerName: "Sara Ahmed",
        startTime: "2026-12-18T14:30:00Z",
        duration: 120,
    },
    {
        id: "3",
        name: "Product Founders Mixer",
        description:
            "Evening networking session connecting builders, designers, and early-stage founders over coffee.",
        location: "The Courtyard Loft",
        capacity: 60,
        status: "done",
        organizerName: "Anas Munir",
        startTime: "2026-11-28T18:00:00Z",
        duration: 90,
    },
]

const ROLE_CONFIG = {
    organizer: {
        badge: "Organizer View",
        title: "My Events",
        subtitle: "Manage the events you host, track attendance capacity, and update event status.",
        emptyTitle: "You haven't created any events yet",
        emptyDescription:
            "Start planning your first gathering — set a schedule, venue, and capacity in under a minute.",
        showCreateButton: true,
    },
    attendee: {
        badge: "Attendee View",
        title: "Discover Events",
        subtitle: "Explore upcoming events near you, check seat availability, and save your spot.",
        emptyTitle: "No events available right now",
        emptyDescription:
            "New events from organizers will appear here as soon as they are published. Check back soon!",
        showCreateButton: false,
    },
    admin: {
        badge: "Admin View",
        title: "All Platform Events",
        subtitle: "Oversee every event across the platform, review organizers, and moderate schedules.",
        emptyTitle: "No events on the platform",
        emptyDescription:
            "Once organizers begin publishing events, all scheduled, completed, and cancelled listings will appear here.",
        showCreateButton: false,
    },
}

const STATUS_STYLES = {
    pending: {
        label: "Pending",
        className: "bg-warning/15 text-warning border-warning/25",
    },
    done: {
        label: "Done",
        className: "bg-success/15 text-success border-success/25",
    },
    cancelled: {
        label: "Cancelled",
        className: "bg-danger/15 text-danger border-danger/25",
    },
}

const STATUS_FILTERS = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "done", label: "Done" },
    { key: "cancelled", label: "Cancelled" },
]

function formatEventDate(isoString) {
    const date = new Date(isoString)
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    })
}

function formatDuration(minutes) {
    if (minutes < 60) return `${minutes} min`
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins ? `${hrs}h ${mins}m` : `${hrs}h`
}

function EmptyState({ roleMeta, hasActiveFilters, onResetFilters }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                <CalendarX2 className="h-7 w-7" aria-hidden="true" />
            </span>

            <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {hasActiveFilters ? "No matching events found" : roleMeta.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                {hasActiveFilters
                    ? "Try adjusting your search query or switching the status filter to see more events."
                    : roleMeta.emptyDescription}
            </p>

            {hasActiveFilters ? (
                <button
                    type="button"
                    onClick={onResetFilters}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-black/10 bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:bg-accent dark:border-white/10"
                >
                    Reset filters
                </button>
            ) : (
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

function EventCardFooter({ role, status }) {
    if (role === "organizer") {
        return (
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent dark:border-white/10"
                >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                </button>
                {status === "pending" ? (
                    <>
                        <button
                            type="button"
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-success/15 px-3 py-2 text-xs font-semibold text-success transition hover:bg-success/25"
                        >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Mark done
                        </button>
                        <button
                            type="button"
                            aria-label="Cancel event"
                            title="Cancel event"
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-danger/10 p-2 text-danger transition hover:bg-danger/20"
                        >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </>
                ) : (
                    <span className="inline-flex flex-1 items-center justify-center rounded-lg bg-background px-3 py-2 text-xs font-medium text-text-secondary">
                        {status === "done" ? "Completed" : "Cancelled"}
                    </span>
                )}
            </div>
        )
    }

    if (role === "admin") {
        return (
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent dark:border-white/10"
                >
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Manage
                </button>
                <button
                    type="button"
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-danger/10 px-3 py-2 text-xs font-semibold text-danger transition hover:bg-danger/20"
                >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                </button>
            </div>
        )
    }

    // Attendee role
    const isJoinable = status === "pending"
    return (
        <button
            type="button"
            disabled={!isJoinable}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                isJoinable
                    ? "cursor-pointer bg-primary text-white shadow-sm hover:bg-primary-hover active:scale-[0.99]"
                    : "cursor-not-allowed bg-background text-text-secondary opacity-70"
            }`}
        >
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {status === "pending"
                ? "Reserve seat"
                : status === "done"
                  ? "Event completed"
                  : "Event cancelled"}
        </button>
    )
}

export default function AllEvents() {
    const { data } = useAuth()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"
    const roleMeta = ROLE_CONFIG[role] ?? ROLE_CONFIG.attendee

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")

    const events = SAMPLE_EVENTS

    const filteredEvents = events.filter((event) => {
        const matchesStatus = statusFilter === "all" || event.status === statusFilter
        const q = searchQuery.trim().toLowerCase()
        const matchesSearch =
            !q ||
            event.name.toLowerCase().includes(q) ||
            event.location.toLowerCase().includes(q) ||
            event.description.toLowerCase().includes(q)
        return matchesStatus && matchesSearch
    })

    const hasActiveFilters = statusFilter !== "all" || searchQuery.trim() !== ""

    const totalCount = events.length
    const pendingCount = events.filter((e) => e.status === "pending").length
    const doneCount = events.filter((e) => e.status === "done").length
    const totalCapacity = events.reduce((acc, e) => acc + (e.capacity || 0), 0)

    const statsByRole = {
        organizer: [
            { label: "Total Hosted", value: totalCount },
            { label: "Upcoming / Pending", value: pendingCount },
            { label: "Completed", value: doneCount },
        ],
        attendee: [
            { label: "Events Available", value: pendingCount },
            { label: "Total Listings", value: totalCount },
            { label: "Total Seats", value: totalCapacity },
        ],
        admin: [
            { label: "Platform Events", value: totalCount },
            { label: "Pending", value: pendingCount },
            { label: "Completed", value: doneCount },
        ],
    }

    const stats = statsByRole[role] ?? statsByRole.attendee

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/15">
                            <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                            {roleMeta.title}
                        </h2>
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-foreground">
                            <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
                            {roleMeta.badge}
                        </span>
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary">{roleMeta.subtitle}</p>
                </div>

                {roleMeta.showCreateButton && (
                    <NavLink
                        to="/dashboard/add-event"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover active:scale-[0.99]"
                    >
                        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        Add Event
                    </NavLink>
                )}
            </div>

            {/* Role Summary Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map(({ label, value }) => (
                    <div
                        key={label}
                        className="rounded-xl border border-black/5 bg-surface px-5 py-4 shadow-sm dark:border-white/10"
                    >
                        <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                            {label}
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
                            {value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Search & Status Filters */}
            <div className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-surface p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
                <div className="relative w-full sm:max-w-xs">
                    <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name or venue..."
                        aria-label="Search events"
                        className={`${fieldClass(false)} pl-10`}
                    />
                </div>

                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
                    {STATUS_FILTERS.map(({ key, label }) => {
                        const active = statusFilter === key
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setStatusFilter(key)}
                                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                    active
                                        ? "bg-primary text-white shadow-sm"
                                        : "bg-background text-text-secondary hover:bg-accent hover:text-foreground"
                                }`}
                            >
                                {label}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Events Grid or Empty State */}
            {filteredEvents.length === 0 ? (
                <EmptyState
                    roleMeta={roleMeta}
                    hasActiveFilters={hasActiveFilters}
                    onResetFilters={() => {
                        setSearchQuery("")
                        setStatusFilter("all")
                    }}
                />
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filteredEvents.map((event) => {
                        const statusStyle = STATUS_STYLES[event.status] ?? STATUS_STYLES.pending

                        return (
                            <article
                                key={event.id}
                                className="flex flex-col justify-between rounded-2xl border border-black/5 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
                            >
                                <div>
                                    {/* Top row: status + role context */}
                                    <div className="flex items-center justify-between gap-2">
                                        <span
                                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyle.className}`}
                                        >
                                            {statusStyle.label}
                                        </span>

                                        {role === "admin" ? (
                                            <span className="truncate text-xs font-medium text-text-secondary">
                                                Host: <span className="text-foreground">{event.organizerName}</span>
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                                                <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                                {event.capacity} seats
                                            </span>
                                        )}
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-foreground">
                                        {event.name}
                                    </h3>
                                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                                        {event.description}
                                    </p>

                                    {/* Metadata */}
                                    <dl className="mt-4 space-y-2 border-t border-black/5 pt-4 text-xs text-text-secondary dark:border-white/10">
                                        <div className="flex items-center gap-2">
                                            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                                            <dd className="truncate text-foreground/90">
                                                {formatEventDate(event.startTime)}
                                            </dd>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                                            <dd>{formatDuration(event.duration)}</dd>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                                            <dd className="truncate">{event.location}</dd>
                                        </div>
                                        {role === "admin" && (
                                            <div className="flex items-center gap-2">
                                                <Users className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                                                <dd>{event.capacity} max capacity</dd>
                                            </div>
                                        )}
                                    </dl>
                                </div>

                                {/* Role-specific Actions */}
                                <div className="mt-5 border-t border-black/5 pt-4 dark:border-white/10">
                                    <EventCardFooter role={role} status={event.status} />
                                </div>
                            </article>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
