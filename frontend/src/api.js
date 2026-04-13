import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const refreshedToken = response.headers["x-session-token"];
    if (refreshedToken) {
      localStorage.setItem("token", refreshedToken);
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;
