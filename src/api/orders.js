import axiosClient from "./axiosClient";

export const placeOrder = (payload) =>
  axiosClient.post("/api/orders", payload).then((r) => r.data);

export const getMyOrders = () =>
  axiosClient.get("/api/orders").then((r) => r.data);

export const getOrder = (id) =>
  axiosClient.get(`/api/orders/${id}`).then((r) => r.data);

export const updateOrderStatus = (id, status) =>
  axiosClient.put(`/api/orders/${id}/status`, { status }).then((r) => r.data);

export const getAllOrdersAdmin = () =>
  axiosClient.get("/api/admin/orders").then((r) => r.data);
