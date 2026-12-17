import api from "../api/api";

export const getResolutionNotesByCustomer = (accountNumber) =>
  api.get(`/resolution-notes/customer/${accountNumber}`);
export const getAllResolutionNotes = getResolutionNotesByCustomer;
export const createResolutionNote = (ticketId, data) =>
  api.post("/resolution-notes/save", data, { params: { ticketId } });
export const deleteResolutionNote = (id) => api.delete(`/resolution-notes/delete/${id}`);
