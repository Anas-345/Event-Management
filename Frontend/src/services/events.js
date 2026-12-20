import { api } from "./axios";

function addEvent(data) {
    return api.post('/event/add', data)
}

function allEvents() {
    return api.get('/event/all')
}

function deleteEvent(eventId) {
    return api.delete(`/event/delete/${eventId}`)
}

function updateEvent({ eventId, ...data }) {
    return api.patch(`/event/update/${eventId}`, data)
}

export { addEvent, allEvents, deleteEvent, updateEvent }