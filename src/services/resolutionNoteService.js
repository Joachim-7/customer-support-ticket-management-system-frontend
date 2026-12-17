import api from "../api/api";

export const getAllResolutionNotes = (accountNumber) => api.get(`/resolution-notes/customer/${accountNumber}`);
export const createResolutionNote = (ticketId, data) =>
  api.post("/resolution-notes/save", data, { params: { ticketId } });
export const deleteResolutionNote = (id) => api.delete(`/resolution-notes/delete/${id}`);
