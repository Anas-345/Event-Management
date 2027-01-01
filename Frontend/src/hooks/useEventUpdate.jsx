import toast from "@/components/toast/Toast";
import { updateEvent } from "@/services/events";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

export default function useEventUpdate() {
    const navigate = useNavigate()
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
            navigate("/dashboard/all-events")
        },
        onError: () => {
            toast({
                type: "error",
                message: "Server error.Please try again later",
            })
        }
    })
    return query
}