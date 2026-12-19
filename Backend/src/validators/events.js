import { body } from "express-validator";

const eventValidator = [
    body("name").trim().isLength({ min: 3, max: 30 }).withMessage("Name must be between 3 to 30 chars"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("location").trim().notEmpty().withMessage("Location is required"),
    body("capacity").isNumeric().withMessage("Invalid Capacity"),
    body("eventStatus").isIn(["pending", "done", "cancelled"]).withMessage("Invalid Status"),
    body("startTime").notEmpty().withMessage("Invalid Date"),
    body("duration").isNumeric().notEmpty().withMessage("Invalid Duration"),
]

export { eventValidator }