import EmptyEvent from "@/components/events/all/EmptyEvent"
import EventHeader from "@/components/events/all/EventHeader"
import StatCards from "@/components/events/all/StatCards"
import EventFilters from "@/components/events/all/EventFilters"
import EventCard from "@/components/events/all/EventCard"
import EventPagination from "@/components/events/all/EventPagination"
import useEvents from "@/hooks/useEvents"
import EventLoader from "@/components/events/all/EventLoader"
import ServerError from "@/components/events/all/ServerError"

export default function AllEvents() {
    const { data, isPending, isError, refetch } = useEvents()
    const eventsData = data?.data
    const events = eventsData?.events

    if (isPending) return <EventLoader />
    if (isError && !eventsData) return <ServerError onRetry={refetch} />
    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
            <EventHeader />

            <StatCards events={events} />

            <EventFilters />

            {events.length === 0 ? (
                <EmptyEvent eventsData={eventsData} />
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {events.map(event => <EventCard key={event.id} event={event} />)}
                    </div>
                </>
            )}
            <EventPagination eventsData={eventsData} />
        </div>
    )
}
