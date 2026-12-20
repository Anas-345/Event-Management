import { Router } from "express";
import { verifyUser } from "../middlewares/verifyUser.js";
import { eventValidator } from "../validators/events.js";
import { eventController } from "../controllers/events.js";

const router = Router()

router.post('/add', verifyUser, eventValidator, eventController.addEvent)
router.get('/all', eventController.allEvents)
router.delete('/delete/:eventId', verifyUser, eventController.deleteEvent)

export { router as eventRouter }