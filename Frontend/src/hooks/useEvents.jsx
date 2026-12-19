import { allEvents } from "@/services/events";
import { useQuery } from "@tanstack/react-query";

function useEvents() {
    const query = useQuery({
        queryKey: ['eventState'],
        queryFn: allEvents
    })
    return query
}

export default useEvents