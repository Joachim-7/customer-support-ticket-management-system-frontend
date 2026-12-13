import api from "../api/api";

export const getAllSupportAreas = () => api.get("/support-areas/all");
export const createSupportArea = (data) => api.post("/support-areas/save", data);
export const updateSupportArea = (id, data) => api.put(`/support-areas/update/${id}`, data);
export const deleteSupportArea = (id) => api.delete(`/support-areas/delete/${id}`);
