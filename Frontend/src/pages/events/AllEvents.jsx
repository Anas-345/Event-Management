import EmptyEvent from "@/components/events/all/EmptyEvent"
import EventHeader from "@/components/events/all/EventHeader"
import StatCards from "@/components/events/all/StatCards"
import EventFilters from "@/components/events/all/EventFilters"
import EventCard from "@/components/events/all/EventCard"
import EventPagination from "@/components/events/all/EventPagination"
import useEvents from "@/hooks/useEvents"
import EventLoader from "@/components/events/all/EventLoader"

export default function AllEvents() {
    const { data, isPending } = useEvents()
    const events = data?.data?.events ?? []
    const totalPages = data?.data?.totalPages

    if (isPending) return <EventLoader />
    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
            <EventHeader />

            <StatCards events={events} />

            <EventFilters />

            {events.length === 0 ? (
                <EmptyEvent />
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {events.map(event => <EventCard key={event.id} event={event} />)}
                    </div>
                    <EventPagination eventsCount={events.length} totalPages={totalPages} />
                </>
            )}
        </div>
    )
}
