import axios from "axios";

// Create API instance with JWT interceptor
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Request interceptor → attach token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor → refresh token if expired
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");
        if (refreshToken) {
          const res = await axios.post("http://127.0.0.1:8000/api/auth/refresh/", {
            refresh: refreshToken,
          });

          localStorage.setItem("access_token", res.data.access);

          API.defaults.headers.Authorization = `Bearer ${res.data.access}`;
          originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
          return API(originalRequest);
        }
      } catch (err) {
        console.error("Refresh token expired, logging out...");
        logout();
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Authentication functions
export const register = (email, password, full_name) =>
  API.post("auth/register/", { email, password, full_name });

export const login = (email, password) =>
  API.post("auth/login/", { email, password }).then((res) => {
    if (res.data.access) {
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);
      localStorage.setItem("user_email", res.data.email);
      localStorage.setItem("user_name", res.data.full_name);
      localStorage.setItem(
        "user",
        JSON.stringify({ email: res.data.email, full_name: res.data.full_name })
      );
    }
    return res.data;
  });

export const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Optional: fetch fresh user from backend
export const fetchUserFromAPI = () => API.get("auth/user/");

// Export API instance
export default API;
