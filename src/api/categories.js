import axiosClient from "./axiosClient";

export const getCategories = () =>
  axiosClient.get("/api/categories").then((r) => r.data);

export const createCategory = (payload) =>
  axiosClient.post("/api/categories", payload).then((r) => r.data);

export const updateCategory = (id, payload) =>
  axiosClient.put(`/api/categories/${id}`, payload).then((r) => r.data);

export const deleteCategory = (id) =>
  axiosClient.delete(`/api/categories/${id}`).then((r) => r.data);
