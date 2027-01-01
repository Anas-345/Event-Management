import { and, count, eq, getTableColumns, ilike, or, sql } from "drizzle-orm"
import { db } from "../db/index.js"
import { eventTable, userTable } from "../db/schema.js"
import { NotFound, UnAuthorize } from "../middlewares/errorHandler.js"

export class eventServices {
    static async addEvent(body, uid) {
        const { name, description, location, capacity, eventStatus, startTime, duration } = body
        await db
            .insert(eventTable)
            .values({
                name, description, duration, startTime, location, capacity, eventStatus, organizerId: uid
            })
    }
    static async allEvents(eventStatus, name, page, limit) {
        eventStatus = eventStatus ?? undefined
        name = name ? `%${name}%` : undefined
        const [{ value }] = await db
            .select({ value: count() })
            .from(eventTable)
            .where(
                and(
                    eventStatus !== undefined ?
                        eq(eventTable.eventStatus, eventStatus) : undefined,
                    name !== undefined ?
                        or(
                            ilike(eventTable.name, name),
                            ilike(eventTable.location, name),
                        ) : undefined,
                )
            )
        let query = db
            .select({
                ...getTableColumns(eventTable),
                organizerName: sql`CONCAT(${userTable.firstName}, ' ' , ${userTable.lastName})`
            })
            .from(eventTable)
            .leftJoin(userTable, eq(eventTable.organizerId, userTable.id))
            .where(
                and(
                    eventStatus !== undefined ?
                        eq(eventTable.eventStatus, eventStatus) : undefined,
                    name !== undefined ?
                        or(
                            ilike(eventTable.name, name),
                            ilike(eventTable.location, name),
                        ) : undefined,
                )
            ).orderBy(eventTable.name)
        if (page !== undefined || limit !== undefined) {
            page = page ?? 1
            limit = limit ?? 10
            query = query.limit(limit).offset((page - 1) * limit)
        }
        const events = await query
        return { events, totalEvents: value, page, limit }
    }
    static async singleEvent(eventId) {
        const [event] = await db
            .select({
                ...getTableColumns(eventTable),
                organizerName: sql`CONCAT(${userTable.firstName}, ' ', ${userTable.lastName})`
            })
            .from(eventTable)
            .leftJoin(userTable, eq(eventTable.organizerId, userTable.id))
            .where(eq(eventTable.id, eventId))
            .limit(1)
        if (!event) throw new NotFound("Event not found")
        return event
    }
    static async deleteEvent(uid, eventId, role) {
        const [event] = await db.select().from(eventTable).where(eq(eventTable.id, eventId)).limit(1)
        if (!event) throw new NotFound("Event not found")
        if (role.toLowerCase() === 'organizer' && uid !== event.organizerId) {
            throw new UnAuthorize("You can't delete that event")
        }
        await db
            .update(eventTable)
            .set({ eventStatus: "cancelled" })
            .where(eq(eventTable.id, eventId))
    }
    static async updateEvent(uid, eventId, role, updatedData) {
        const [event] = await db.select().from(eventTable).where(eq(eventTable.id, eventId)).limit(1)
        if (!event) throw new NotFound("Event not found")
        if (role.toLowerCase() === 'organizer' && uid !== event.organizerId) {
            throw new UnAuthorize("You can't update that event")
        }
        await db
            .update(eventTable)
            .set(updatedData)
            .where(eq(eventTable.id, eventId))
    }
}