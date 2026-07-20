import axiosClient from "./axiosClient";

export const getCart = () =>
  axiosClient.get("/api/cart").then((r) => r.data);

export const addToCart = (bookId, quantity) =>
  axiosClient.post("/api/cart/add", { bookId, quantity }).then((r) => r.data);

export const updateCartItem = (itemId, bookId, quantity) =>
  axiosClient
    .put(`/api/cart/update/${itemId}`, { bookId, quantity })
    .then((r) => r.data);

export const removeCartItem = (itemId) =>
  axiosClient.delete(`/api/cart/remove/${itemId}`).then((r) => r.data);

export const clearCart = () =>
  axiosClient.delete("/api/cart/clear").then((r) => r.data);
