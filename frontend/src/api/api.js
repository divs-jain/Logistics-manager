import axios from "axios";

// central axios instance
const api = axios.create({
  // OLD (local PC only) - backend address was hard-coded:
  // baseURL: "http://localhost:4000",

  // NEW (works locally AND online):
  // - Online: uses VITE_API_URL, set in Netlify's environment variables (your Render backend URL)
  // - On your PC: VITE_API_URL is not set, so it falls back to http://localhost:4000 (same as before)
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
});

// attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// expired/invalid token -> back to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes("/auth/login");
    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

export default api;
