import { body, query } from "express-validator";

const statusEnum = ["pending", "done", "cancelled"]

const eventValidator = [
    body("name").trim().isLength({ min: 3, max: 30 }).withMessage("Name must be between 3 to 30 chars"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("location").trim().notEmpty().withMessage("Location is required"),
    body("capacity").isNumeric().withMessage("Invalid Capacity"),
    body("eventStatus").isIn(statusEnum).withMessage("Invalid Status"),
    body("startTime").notEmpty().withMessage("Invalid Date"),
    body("duration").isNumeric().notEmpty().withMessage("Invalid Duration"),
]

const eventUpdateValidator = [
    body("name").optional({ values: undefined }).trim().isLength({ min: 3, max: 30 }).withMessage("Name must be between 3 to 30 chars"),
    body("description").optional({ values: undefined }).trim().notEmpty().withMessage("Description is required"),
    body("location").optional({ values: undefined }).trim().notEmpty().withMessage("Location is required"),
    body("capacity").optional({ values: undefined }).isNumeric().withMessage("Invalid Capacity"),
    body("eventStatus").optional({ values: undefined }).isIn(statusEnum).withMessage("Invalid Status"),
    body("startTime").optional({ values: undefined }).notEmpty().withMessage("Invalid Date"),
    body("duration").optional({ values: undefined }).isNumeric().notEmpty().withMessage("Invalid Duration"),
]

const filterValidator = [
    query("eventStatus").customSanitizer(value => statusEnum.includes(value) ? value : undefined),
    query("name").trim().customSanitizer(value => value === "" ? undefined : value),
    query('page').customSanitizer(value => {
        const page = Number(value)
        if (page < 1 || !Number.isInteger(page) || !page)
            return 1
        return page
    }),
    query('limit').customSanitizer(value => {
        const limit = Number(value)
        if (limit < 5 || !Number.isInteger(limit) || !limit)
            return 5
        if (limit > 20) return 20
        return limit
    })
]

export { eventValidator, eventUpdateValidator, filterValidator }