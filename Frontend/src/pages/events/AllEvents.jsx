import EmptyEvent from "@/components/events/all/EmptyEvent"
import EventHeader from "@/components/events/all/EventHeader"
import StatCards from "@/components/events/all/StatCards"
import EventFilters from "@/components/events/all/EventFilters"
import EventCard from "@/components/events/all/EventCard"
import useEvents from "@/hooks/useEvents"

export default function AllEvents() {
    const { data } = useEvents()
    const events = data?.data?.events

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
            <EventHeader />

            <StatCards />

            <EventFilters />

            {events.length === 0 ? (
                <EmptyEvent />
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {events.map(event => <EventCard key={event.id} event={event} />)}
                </div>
            )}
        </div>
    )
}
