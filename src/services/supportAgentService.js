import api from "../api/api";

export const getAllSupportAgents = () => api.get("/support-agents/all");
export const getSupportAgentById = (id) => api.get(`/support-agents/${id}`);
export const createSupportAgent = (data) => api.post("/support-agents/save", data);
export const updateSupportAgent = (id, data) => api.put(`/support-agents/update/${id}`, data);
export const deleteSupportAgent = (id) => api.delete(`/support-agents/delete/${id}`);
