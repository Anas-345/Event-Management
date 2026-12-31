import { matchedData, validationResult } from "express-validator"
import { BadRequest, UnAuthorize } from "../middlewares/errorHandler.js"
import { eventServices } from "../services/events.js"

export class eventController {
    static async addEvent(req, res, next) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()) throw new BadRequest(errors.array()[0].msg)
            if (req.role.toLowerCase() !== 'organizer') throw new UnAuthorize("You don't have access")
            await eventServices.addEvent(req.body, req.uid)
            return res.status(201).json({ message: "Event created successfully" })
        } catch (error) {
            next(error)
        }
    }
    static async allEvents(req, res, next) {
        try {
            const { eventStatus, name, page, limit } = matchedData(req)
            const { events, totalEvents, page: currentPage, limit: currentLimit } = await eventServices.allEvents(eventStatus, name, page, limit)
            const totalPages = currentLimit ? Math.ceil(totalEvents / currentLimit) : 1
            const hasNextPage = currentLimit ? currentPage * currentLimit < totalEvents : false
            const hasPreviousPage = currentLimit ? (currentPage * currentLimit) - currentLimit !== 0 : false
            res.status(200).json({ message: "Events fetched successfully", events, totalEvents, totalPages, hasNextPage, hasPreviousPage, currentPage: currentPage ?? 1, limit: currentLimit ?? totalEvents })
        } catch (error) {
            next(error)
        }
    }
    static async singleEvent(req, res, next) {
        try {
            const errors = validationResult(req)
            const { eventId } = req.params
            if (!errors.isEmpty()) throw new BadRequest(errors.array()[0].msg)
            const event = await eventServices.singleEvent(eventId)
            res.status(200).json({ message: "Event found", event })
        } catch (error) {
            next(error)
        }
    }
    static async deleteEvent(req, res, next) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()) throw new BadRequest(errors.array()[0].msg)

            const { role, uid } = req
            const { eventId } = req.params
            if (!['organizer', 'admin'].includes(role.toLowerCase())) throw new UnAuthorize("You don't have access")

            await eventServices.deleteEvent(uid, eventId, role)
            return res.status(204).end()
        } catch (error) {
            next(error)
        }
    }
    static async updateEvent(req, res, next) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()) throw new BadRequest(errors.array()[0].msg)
            const updatedData = matchedData(req)
            const { role, uid } = req
            const { eventId } = req.params
            if (!['organizer', 'admin'].includes(role.toLowerCase())) throw new UnAuthorize("You don't have access")
            if (Object.keys(updatedData).length === 0) throw new BadRequest("No data to update")
            await eventServices.updateEvent(uid, eventId, role, updatedData)
            return res.status(200).json({ message: "Event updated successfully" })

        } catch (error) {
            next(error)
        }
    }
}