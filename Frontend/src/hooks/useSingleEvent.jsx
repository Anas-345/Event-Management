import { singleEvent } from "@/services/events";
import { useQuery } from "@tanstack/react-query";

export default function useSingleEvent(eventId) {
    const query = useQuery({
        queryKey: ['singleEvent'],
        queryFn: () => singleEvent(eventId),
        enabled: !!eventId,
        gcTime: 0
    })
    return query
}