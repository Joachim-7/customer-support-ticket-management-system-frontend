import api from "../api/api";

export const getAllWorkstations = () => api.get("/workstations/all");
export const getFreeWorkstations = () => api.get("/workstations/free");
export const createWorkstation = (data) => api.post("/workstations/save", data);
export const updateWorkstation = (id, data) => api.put(`/workstations/update/${id}`, data);
export const deleteWorkstation = (id) => api.delete(`/workstations/delete/${id}`);
