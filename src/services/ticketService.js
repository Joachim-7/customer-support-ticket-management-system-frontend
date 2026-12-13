import api from "../api/api";

export const getAllTickets = () => api.get("/tickets/all");
export const createTicket = (data) => api.post("/tickets/save", data);
export const deleteTicket = (id) => api.delete(`/tickets/delete/${id}`);
