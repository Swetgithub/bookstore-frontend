import axios from "axios";

// If VITE_API_BASE_URL is set, calls go straight to the backend.
// Otherwise requests hit relative "/api/..." paths, which the Vite dev
// server proxies to http://localhost:8080 (see vite.config.js) — this
// sidesteps CORS entirely during local development.
const baseURL = import.meta.env.VITE_API_BASE_URL || "";

const axiosClient = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("folio_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("folio_token");
      localStorage.removeItem("folio_user");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
