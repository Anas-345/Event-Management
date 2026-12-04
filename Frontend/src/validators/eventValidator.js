import z from "zod";

const eventValidator = z.object({
    name: z.string().trim().min(3, "Event name must have minimum 3 chars").max(30, "Event name cannot exceed 30 chars"),
    description: z.string().trim().nonempty("Description is required"),
    location: z.string().trim().nonempty("Location is required"),
    capacity: z.coerce.number().int().min(0, "Capacity can't be negative").optional(),
    duration: z.coerce.number().min(1, "Duration should be positive"),
    startTime: z.string().min(1, "Start time is required").refine(
        (val) => {
            const selectedDate = new Date(val)
            const minAllowedDate = new Date(Date.now() + 60 * 60 * 1000)
            return selectedDate >= minAllowedDate
        }, "Start time must be at least 1 hr from now"
    )
})

export { eventValidator }