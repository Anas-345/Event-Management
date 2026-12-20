import useAuth from "@/hooks/useAuth"


export default function StatCards({ events }) {
    const { data } = useAuth()
    const role = data?.data?.role?.toLowerCase() ?? "attendee"

    const totalCount = events.length
    const pendingCount = events.filter(e => e.eventStatus === 'pending').length
    const doneCount = events.filter(e => e.eventStatus === 'done').length
    const totalCapacity = events.reduce((sum, e) => sum + e.capacity, 0)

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

    return <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
}