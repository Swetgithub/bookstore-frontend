import axiosClient from "./axiosClient";

export const getBooks = (params = {}) =>
  axiosClient.get("/api/books", { params }).then((r) => r.data);

export const getBook = (id) =>
  axiosClient.get(`/api/books/${id}`).then((r) => r.data);

export const createBook = (payload) =>
  axiosClient.post("/api/books", payload).then((r) => r.data);

export const updateBook = (id, payload) =>
  axiosClient.put(`/api/books/${id}`, payload).then((r) => r.data);

export const deleteBook = (id) =>
  axiosClient.delete(`/api/books/${id}`).then((r) => r.data);
