import api from "../api/api";

export const getTickets = () => api.get("/tickets/all");
export const getAllTickets = getTickets;
export const getTicketsByStatus = (status) =>
  api.get("/tickets/by-status", { params: { status } });
export const getTicketsBetween = (start, end) =>
  api.get("/tickets/between", { params: { start, end } });
export const getTicketStatsByStatus = () => api.get("/tickets/stats/by-status");
export const getTicketById = (id) => api.get(`/tickets/${id}`);
export const createTicket = (data) => api.post("/tickets/save", data);
export const deleteTicket = (id) => api.delete(`/tickets/delete/${id}`);
export const changeTicketStatus = (id, newStatus) =>
  api.patch("/tickets/" + id + "/status", null, {
    params: { status: newStatus },
  });
