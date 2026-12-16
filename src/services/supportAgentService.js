import api from "../api/api";

export const getAllSupportAgents = () => api.get("/support-agents/all");
export const getSupportAgentById = (id) => api.get(`/support-agents/${id}`);
export const addSupportAreaToAgent = (id, supportAreaId) =>
  api.put(`/support-agents/${id}/support-areas/${supportAreaId}`);
export const changeWorkstation = (id, stationNumber) =>
  api.patch(`/support-agents/${id}/workstation`, null, {
    params: { stationNumber },
  });
export const createSupportAgent = (data) => api.post("/support-agents/save", data);
export const updateSupportAgent = (id, data) => api.put(`/support-agents/update/${id}`, data);
export const deleteSupportAgent = (id) => api.delete(`/support-agents/delete/${id}`);
