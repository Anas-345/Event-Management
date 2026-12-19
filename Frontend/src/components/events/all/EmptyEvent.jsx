import { ROLE_CONFIG } from "@/data/event";
import useAuth from "@/hooks/useAuth";
import { CalendarPlus, CalendarX2 } from "lucide-react";
import { NavLink } from "react-router";

export default function EmptyEvent() {
    const { data } = useAuth()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"
    const roleMeta = ROLE_CONFIG[role] ?? ROLE_CONFIG.attendee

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