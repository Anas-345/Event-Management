import { db } from "../db/index.js"
import { eventTable } from "../db/schema.js"

export class eventServices {
    static async addEvent(body, uid) {
        const { name, description, location, capacity, status, startTime, duration } = body
        await db.insert(eventTable).values({
            name, description, duration, startTime, location, capacity, status, organizerId: uid
        })
    }
    static async allEvents() {
        return await db.select().from(eventTable)
    }
}