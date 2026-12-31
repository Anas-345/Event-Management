import { ArrowLeft, CalendarClock, CalendarX2, Clock, MapPin, User, Users } from "lucide-react"
import { NavLink, useParams } from "react-router"
import useSingleEvent from "@/hooks/useSingleEvent"
import PageLoader from "@/components/ui/PageLoader"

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

function formatEventDate(isoString) {
    const date = new Date(isoString)
    return date.toLocaleString("en-US", {
        weekday: "short",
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

export default function EventDetail() {
    const { eventId } = useParams()
    const { data, isPending, isError } = useSingleEvent(eventId)
    const event = data?.data?.event

    if (isPending) return <PageLoader label="Loading event details..." />

    if (isError || !event) {
        return (
            <div className="mx-auto w-full max-w-3xl pb-8">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                        <CalendarX2 className="h-7 w-7" aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                        Event not found
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        The event you&apos;re looking for doesn&apos;t exist or may have been removed.
                    </p>

                    <NavLink
                        to="/dashboard/all-events"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back to all events
                    </NavLink>
                </div>
            </div>
        )
    }

    const statusStyle = STATUS_STYLES[event.eventStatus] ?? STATUS_STYLES.pending

    return (
        <div className="mx-auto w-full max-w-3xl space-y-6 pb-8">
            <NavLink
                to="/dashboard/all-events"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all events
            </NavLink>

            <article className="rounded-2xl border border-black/5 bg-surface p-6 shadow-sm sm:p-8 dark:border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle.className}`}
                    >
                        {statusStyle.label}
                    </span>

                    {event.organizerName && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
                            <User className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            Hosted by <span className="text-foreground">{event.organizerName}</span>
                        </span>
                    )}
                </div>

                <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {event.name}
                </h1>

                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-secondary sm:text-base">
                    {event.description}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-black/5 pt-6 sm:grid-cols-2 dark:border-white/10">
                    <div className="flex items-start gap-3 rounded-xl bg-background p-3.5">
                        <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <dt className="text-xs font-medium text-text-secondary">Date &amp; Time</dt>
                            <dd className="mt-0.5 text-sm font-medium text-foreground">
                                {formatEventDate(event.startTime)}
                            </dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl bg-background p-3.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <dt className="text-xs font-medium text-text-secondary">Duration</dt>
                            <dd className="mt-0.5 text-sm font-medium text-foreground">
                                {formatDuration(event.duration)}
                            </dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl bg-background p-3.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <dt className="text-xs font-medium text-text-secondary">Location</dt>
                            <dd className="mt-0.5 text-sm font-medium text-foreground">
                                {event.location}
                            </dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl bg-background p-3.5">
                        <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <dt className="text-xs font-medium text-text-secondary">Capacity</dt>
                            <dd className="mt-0.5 text-sm font-medium text-foreground">
                                {event.capacity} seats
                            </dd>
                        </div>
                    </div>
                </dl>
            </article>
        </div>
    )
}
