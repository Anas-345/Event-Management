import { api } from "./axios";

function addEvent(data) {
    return api.post('/event/add', data)
}

function allEvents() {
    return api.get('/event/all')
}

export { addEvent, allEvents }