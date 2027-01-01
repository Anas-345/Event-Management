import { ArrowLeft, CalendarClock, CalendarPlus, CalendarX2, CircleAlert, LoaderCircle } from "lucide-react"
import { fieldClass } from "@/components/ui/inputFieldStyle"
import InputField from "@/components/ui/InputField"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { eventValidator } from "@/validators/eventValidator"
import toast from "@/components/toast/Toast"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addEvent } from "@/services/events"
import { NavLink, useNavigate, useParams } from "react-router"
import { useEffect } from "react"
import useEventUpdate from "@/hooks/useEventUpdate"
import useSingleEvent from "@/hooks/useSingleEvent"
import PageLoader from "@/components/ui/PageLoader"

const formatForDateTimeLocal = (date) => {
    if (!date) return "";
    const d = new Date(date);

    const offset = d.getTimezoneOffset() * 60000;
    const localISOTime = new Date(d.getTime() - offset).toISOString();

    return localISOTime.slice(0, 16);
};


export default function AddEvent() {
    const { register, handleSubmit, formState: { errors }, reset, getValues } = useForm({
        resolver: zodResolver(eventValidator)
    })
    const { eventId } = useParams()
    const navigate = useNavigate()

    const queryClient = useQueryClient()

    const { mutate: updateEvent, isPending: updatePending } = useEventUpdate()

    const { data: singleEventData, isPending: eventPending, isError } = useSingleEvent(eventId)

    const { mutate, isPending } = useMutation({
        mutationFn: addEvent,
        onSuccess: () => {
            toast({
                type: 'success',
                title: 'Add Event',
                message: 'Event added successfully'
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

    function submit(data) {
        if (eventId) {
            const updatedData = getValues(undefined, {
                dirtyFields: true
            })
            updateEvent({ eventId, ...updatedData })
        } else {
            mutate({ ...data, eventStatus: 'pending' })
        }
    }

    function handleErrors() {
        const firstError = Object.values(errors)[0]?.message
        toast({
            type: "error",
            message: firstError || "Please review the highlighted fields and try again.",
        })
    }
    useEffect(() => {
        const event = singleEventData?.data?.event
        if (event) {
            reset({
                name: event.name,
                location: event.location,
                description: event.description,
                capacity: event.capacity,
                duration: event.duration,
                startTime: formatForDateTimeLocal(event.startTime)
            })
        }
    }, [singleEventData])

    if (eventPending && eventId) return <PageLoader label="Loading event details..." />
    if (isError && eventId) {
        return (
            <div className="mx-auto w-full max-w-3xl pb-8">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-surface/70 px-6 py-16 text-center dark:border-white/15">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm">
                        <CalendarX2 className="h-7 w-7" aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                        Event not found
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        The event you&apos;re trying to edit doesn&apos;t exist or may have been removed.
                    </p>

                    <NavLink
                        to="/dashboard/all-events"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back to all events
                    </NavLink>
                </div>
            </div>
        )
    }

    return (
        <div className="mx-auto w-full max-w-3xl pb-8">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/15">
                            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                            {
                                eventId ?
                                    'Update Event' :
                                    'Create a new event'
                            }
                        </h2>
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary">
                        {
                            eventId ?
                                'Change details below to update your event.' :
                                'Fill in the details below to schedule and publish your event.'
                        }
                    </p>
                </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-surface p-6 shadow-xl shadow-foreground/5 sm:p-8 dark:border-white/10">
                <form onSubmit={handleSubmit(submit, handleErrors)} className="space-y-6">
                    <div className="space-y-5">
                        <div className="border-b border-black/5 pb-3 dark:border-white/10">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-secondary">
                                Event Details
                            </h3>
                        </div>

                        <InputField
                            label="Event name"
                            id="event-name"
                            placeholder="e.g. Design Systems Summit"
                            register={register}
                            fieldName="name"
                            error={errors.name}
                        />

                        <div>
                            <label htmlFor="event-description" className="mb-1.5 block text-sm font-medium text-foreground">
                                Description <span className="text-danger">*</span>
                            </label>
                            <textarea
                                id="event-description"
                                {...register("description")}
                                rows={4}
                                placeholder="Share what makes this event special — topics, speakers, agenda, or what attendees should bring."
                                className={`${fieldClass(false)} min-h-26 resize-y`}
                            />
                            {errors.description && (
                                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger" role="alert">
                                    <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {errors.description.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-5 pt-1">
                        <div className="border-b border-black/5 pb-3 dark:border-white/10">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-secondary">
                                Schedule &amp; Venue
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <InputField
                                label="Location"
                                id="event-location"
                                placeholder="e.g. Convention Center Hall B"
                                register={register}
                                fieldName="location"
                                error={errors.location}
                            />

                            <InputField
                                label="Capacity"
                                type="number"
                                id="event-capacity"
                                register={register}
                                fieldName="capacity"
                                placeholder="e.g. 150"
                                error={errors.capacity}
                            />

                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="event-start-time" className="mb-1.5 block text-sm font-medium text-foreground">
                                    Start date &amp; time <span className="text-danger">*</span>
                                </label>
                                <div className="group relative">
                                    <CalendarClock
                                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary transition-colors group-focus-within:text-primary"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="event-start-time"
                                        name="startTime"
                                        type="datetime-local"
                                        className={`${fieldClass(false)} pl-10`}
                                        {...register("startTime")}
                                    />
                                    {errors.startTime && (
                                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger" role="alert">
                                            <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {errors.startTime.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <InputField
                                label="Duration (minutes)"
                                id="event-duration"
                                type="number"
                                register={register}
                                fieldName="duration"
                                placeholder="e.g. 90"
                                error={errors.duration}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-black/5 pt-5 sm:flex-row sm:items-center sm:justify-end dark:border-white/10">
                        <button
                            type="reset"
                            disabled={eventId ? updatePending : isPending}
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10"
                        >
                            Clear form
                        </button>

                        <button
                            type="submit"
                            disabled={eventId ? updatePending : isPending}
                            className="inline-flex min-w-40 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 focus:ring-offset-surface active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-primary disabled:active:scale-100"
                        >
                            {isPending && (
                                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                            )}
                            {
                                eventId ?
                                    updatePending ? 'Updating event...' : 'Update event'
                                    :
                                    isPending ? "Creating event..." : "Create event"
                            }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
