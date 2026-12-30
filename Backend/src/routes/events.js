import { Router } from "express";
import { verifyUser } from "../middlewares/verifyUser.js";
import { eventUpdateValidator, eventValidator, filterValidator } from "../validators/events.js";
import { eventController } from "../controllers/events.js";

const router = Router()

router.post('/add', verifyUser, eventValidator, eventController.addEvent)
router.get('/all', filterValidator, eventController.allEvents)
router.delete('/delete/:eventId', verifyUser, eventController.deleteEvent)
router.patch('/update/:eventId', verifyUser, eventUpdateValidator, eventController.updateEvent)

export { router as eventRouter }