import { eq } from "drizzle-orm"
import { db } from "../db/index.js"
import { eventTable } from "../db/schema.js"
import { NotFound, UnAuthorize } from "../middlewares/errorHandler.js"

export class eventServices {
    static async addEvent(body, uid) {
        const { name, description, location, capacity, eventStatus, startTime, duration } = body
        await db.insert(eventTable).values({
            name, description, duration, startTime: new Date(startTime), location, capacity, eventStatus, organizerId: uid
        })
    }
    static async allEvents() {
        return await db.select().from(eventTable)
    }
    static async deleteEvent(uid, eventId, role) {
        const [event] = await db.select().from(eventTable).where(eq(eventTable.id, eventId)).limit(1)
        if (!event) throw new NotFound("Event not found")
        if (role.toLowerCase() === 'organizer' && uid !== event.organizerId) {
            throw new UnAuthorize("You can't delete that event")
        }
        await db.delete(eventTable).where(eq(eventTable.id, eventId))
    }
    static async updateEvent(uid, eventId, role, updatedData) {
        const [event] = await db.select().from(eventTable).where(eq(eventTable.id, eventId)).limit(1)
        if (!event) throw new NotFound("Event not found")
        if (role.toLowerCase() === 'organizer' && uid !== event.organizerId) {
            throw new UnAuthorize("You can't update that event")
        }
        await db.update(eventTable).set(updatedData).where(eq(eventTable.id, eventId))
    }
}