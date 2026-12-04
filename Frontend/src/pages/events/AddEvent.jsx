import { CalendarClock, CalendarPlus, LoaderCircle } from "lucide-react"
import { fieldClass } from "@/components/ui/inputFieldStyle"
import InputField from "@/components/ui/InputField"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { eventValidator } from "@/validators/eventValidator"

export default function AddEvent() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(eventValidator)
    })
    const isLoading = false

    function submit(data) {
        console.log(data)
    }

    function handleErrors() {
        console.log(errors)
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
                            Create a new event
                        </h2>
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary">
                        Fill in the details below to schedule and publish your event.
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
                            />

                            <InputField
                                label="Capacity"
                                type="number"
                                id="event-capacity"
                                register={register}
                                fieldName="capacity"
                                placeholder="e.g. 150"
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
                                </div>
                            </div>

                            <InputField
                                label="Duration (minutes)"
                                id="event-duration"
                                type="number"
                                register={register}
                                fieldName="duration"
                                placeholder="e.g. 90"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-black/5 pt-5 sm:flex-row sm:items-center sm:justify-end dark:border-white/10">
                        <button
                            type="reset"
                            disabled={isLoading}
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10"
                        >
                            Clear form
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="inline-flex min-w-40 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 focus:ring-offset-surface active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-primary disabled:active:scale-100"
                        >
                            {isLoading && (
                                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                            )}
                            {isLoading ? "Creating event..." : "Create event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
