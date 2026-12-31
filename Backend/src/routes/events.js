import { Router } from "express";
import { verifyUser } from "../middlewares/verifyUser.js";
import { checkValidId, eventUpdateValidator, eventValidator, filterValidator } from "../validators/events.js";
import { eventController } from "../controllers/events.js";

const router = Router()

router.post('/add', verifyUser, eventValidator, eventController.addEvent)
router.get('/all', filterValidator, eventController.allEvents)
router.get('/singleEvent/:eventId', checkValidId, eventController.singleEvent)
router.delete('/delete/:eventId', verifyUser, checkValidId, eventController.deleteEvent)
router.patch('/update/:eventId', verifyUser, checkValidId, eventUpdateValidator, eventController.updateEvent)


export { router as eventRouter }