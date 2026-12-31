import { api } from "./axios";

function addEvent(data) {
    return api.post('/event/add', data)
}

function allEvents(eventStatus = '', name = '', page, limit) {
    return api.get('/event/all', {
        params: {
            eventStatus, name, page, limit
        }
    })
}

function deleteEvent(eventId) {
    return api.delete(`/event/delete/${eventId}`)
}

function updateEvent({ eventId, ...data }) {
    return api.patch(`/event/update/${eventId}`, data)
}

function singleEvent(eventId) {
    return api.get(`/event/singleEvent/${eventId}`)
}

export { addEvent, allEvents, deleteEvent, updateEvent, singleEvent }