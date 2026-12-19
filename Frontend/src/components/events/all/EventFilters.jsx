import { fieldClass } from "@/components/ui/inputFieldStyle"
import { Search } from "lucide-react"
import { useState } from "react"

const STATUS_FILTERS = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "done", label: "Done" },
    { key: "cancelled", label: "Cancelled" },
]

export default function EventFilters() {
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")

    return <div className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-surface p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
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
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${active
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
}