import toast from "@/components/toast/Toast"
import useEventUpdate from "@/hooks/useEventUpdate"
import { deleteEvent } from "@/services/events"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CheckCircle2, Edit3, ShieldCheck, Trash2, UserCheck, XCircle } from "lucide-react"
import { useNavigate } from "react-router"

export default function EventCardFooter({ role, eventStatus, id }) {
    const navigate = useNavigate()
    const { mutate: updateEvent } = useEventUpdate()
    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: deleteEvent,
        onSuccess: () => {
            toast({
                type: 'success',
                title: 'Cancel Event',
                message: 'Event Cancelled Successfully'
            })
            queryClient.invalidateQueries({
                queryKey: ['eventState']
            })
        }
    })
    if (role === "organizer") {
        return (
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent dark:border-white/10"
                    onClick={() => navigate(`/dashboard/edit-event/${id}`)}
                >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                </button>
                {eventStatus === "pending" ? (
                    <>
                        <button
                            type="button"
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-success/15 px-3 py-2 text-xs font-semibold text-success transition hover:bg-success/25"
                            onClick={() => updateEvent({ eventId: id, eventStatus: 'done' })}
                        >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Mark done
                        </button>
                        <button
                            type="button"
                            aria-label="Cancel event"
                            title="Cancel event"
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-danger/10 p-2 text-danger transition hover:bg-danger/20"
                            onClick={() => mutate(id)}
                        >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </>
                ) : (
                    <span className="inline-flex flex-1 items-center justify-center rounded-lg bg-background px-3 py-2 text-xs font-medium text-text-secondary">
                        {eventStatus === "done" ? "Completed" : "Cancelled"}
                    </span>
                )}
            </div>
        )
    }

    if (role === "admin") {
        return (
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-transparent px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent dark:border-white/10"
                >
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Manage
                </button>
                <button
                    type="button"
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-danger/10 px-3 py-2 text-xs font-semibold text-danger transition hover:bg-danger/20"
                    onClick={() => mutate(id)}
                >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Cancel
                </button>
            </div>
        )
    }

    const isJoinable = eventStatus === "pending"
    return (
        <button
            type="button"
            disabled={!isJoinable}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${isJoinable
                ? "cursor-pointer bg-primary text-white shadow-sm hover:bg-primary-hover active:scale-[0.99]"
                : "cursor-not-allowed bg-background text-text-secondary opacity-70"
                }`}
        >
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isJoinable
                ? "Reserve seat"
                : eventStatus === "done"
                    ? "Event completed"
                    : "Event cancelled"}
        </button>
    )
}