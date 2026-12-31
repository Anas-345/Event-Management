import useAuth from "@/hooks/useAuth"
import { CalendarClock, Clock, MapPin, Users } from "lucide-react"
import { useNavigate } from "react-router"
import EventCardFooter from "./EventCardFooter"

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

export default function EventCard({ event }) {
    const { data } = useAuth()
    const navigate = useNavigate()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"
    const statusStyle = STATUS_STYLES[event.eventStatus] ?? STATUS_STYLES.pending

    return (
        <article
            onClick={() => navigate(`/dashboard/event-details/${event.id}`)}
            className="flex cursor-pointer flex-col justify-between rounded-2xl border border-black/5 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
        >
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyle.className}`}
                    >
                        {statusStyle.label}
                    </span>

                    {role === "admin" ? (
                        <span className="truncate text-xs font-medium text-text-secondary">
                            Host: <span className="text-foreground">{event?.organizerName}</span>
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                            <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {event.capacity} seats
                        </span>
                    )}
                </div>

                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-foreground">
                    {event.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                    {event.description}
                </p>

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

            <div
                onClick={e => e.stopPropagation()}
                className="mt-5 border-t border-black/5 pt-4 dark:border-white/10"
            >
                <EventCardFooter role={role} eventStatus={event.eventStatus} id={event.id} />
            </div>
        </article>
    )
}