import { allEvents } from "@/services/events";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useSearchParams } from "react-router";

function useEvents() {
    const [searchParam, setSearchParam] = useSearchParams()
    const name = searchParam.get('name')
    const eventStatus = searchParam.get('eventStatus')
    const page = searchParam.get('page') ?? 1
    const limit = searchParam.get('limit') ?? 10
    useEffect(() => {
        if (!searchParam.has('page') || !searchParam.has('limit')) {
            setSearchParam(prev => {
                prev.set('page', page)
                prev.set('limit', limit)
                return prev
            })
        }
    }, [])
    const query = useQuery({
        queryKey: ['eventState', name, eventStatus, page],
        queryFn: () => allEvents(eventStatus, name, page, limit)
    })
    return query
}

export default useEvents