import axios from "axios";

// Point this at your Express server (see .env: VITE_API_BASE_URL)
const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the JWT token (if present) to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token is invalid/expired, bounce back to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export interface Product {
  _id: string;
  name: string;
  mfg_date: string;
  origin: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiErrorShape {
  error?: string | { message: string }[];
}

export function extractErrorMessage(err: unknown): string {
  const fallback = "Something went wrong. Please try again.";
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiErrorShape | undefined;
    if (!data?.error) return fallback;
    if (typeof data.error === "string") return data.error;
    if (Array.isArray(data.error)) {
      return data.error.map((e) => e.message).join(", ");
    }
  }
  return fallback;
}
