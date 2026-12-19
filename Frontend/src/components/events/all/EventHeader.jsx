import { ROLE_CONFIG } from "@/data/event";
import useAuth from "@/hooks/useAuth";
import { CalendarDays, CalendarPlus, Sparkles } from "lucide-react";
import { NavLink } from "react-router";

export default function EventHeader() {
    const { data } = useAuth()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"
    const roleMeta = ROLE_CONFIG[role] ?? ROLE_CONFIG.attendee

    return (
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
    )
}