import { allEvents } from "@/services/events";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

function useEvents() {
    const [searchParam] = useSearchParams()
    const name = searchParam.get('name')
    const eventStatus = searchParam.get('eventStatus')
    const page = searchParam.get('page')
    const limit = searchParam.get('limit')
    const query = useQuery({
        queryKey: ['eventState', name, eventStatus, page],
        queryFn: () => allEvents(eventStatus, name, page, limit)
    })
    return query
}

export default useEvents