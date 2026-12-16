import api from "../api/api";

export const getAllCustomers = () => api.get("/customers/all");
export const getCustomersOfSupportAgent = (supportAgentId) =>
  api.get(`/customers/of-support-agent/${supportAgentId}`);
export const getCustomersByLastName = (lastName) =>
  api.get("/customers/by-last-name", { params: { lastName } });
export const createCustomer = (data) => api.post("/customers/save", data);
export const updateCustomer = (id, data) => api.put(`/customers/update/${id}`, data);
export const deleteCustomer = (id) => api.delete(`/customers/delete/${id}`);
