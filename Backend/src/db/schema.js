import { integer, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum("role_enum", ["admin", "organizer", "attendee"])

export const userTable = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    role: roleEnum("role").notNull(),
    email: text("email").unique().notNull(),
    password: text("password").notNull()
})

export const statusEnum = pgEnum("status_enum", ["pending", "done", "cancelled"])

export const eventTable = pgTable("events", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    description: text("desc").notNull(),
    location: text("location").notNull(),
    capacity: integer("capacity"),
    eventStatus: statusEnum("eventStatus").notNull(),
    organizerId: uuid("oid").notNull().references(() => userTable.id),
    startTime: timestamp("start_time", { withTimezone: true }).notNull(),
    duration: integer("duration").notNull()
})