import api from "../api/api";

export const getAllResolutionNotes = (accountNumber) => api.get(`/resolution-notes/customer/${accountNumber}`);
export const createResolutionNote = (ticketId, data) => api.post(`/resolution-notes/save?ticketId=${ticketId}`, data);
export const deleteResolutionNote = (id) => api.delete(`/resolution-notes/delete/${id}`);
