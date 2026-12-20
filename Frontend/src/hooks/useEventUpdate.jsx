import toast from "@/components/toast/Toast";
import { updateEvent } from "@/services/events";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useEventUpdate() {
    const queryClient = useQueryClient()
    const query = useMutation({
        mutationFn: updateEvent,
        onSuccess: () => {
            toast({
                title: 'Update Event',
                type: 'success',
                message: 'Event updated successfully'
            })
            queryClient.invalidateQueries({
                queryKey: ['eventState']
            })
        }
    })
    return query
}