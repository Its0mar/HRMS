import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { API_ROUTES } from "./apiRoutes";
import { useAuthStore } from "../store/useAuthStore";

const BASE_URL = API_ROUTES.BASE;

// Main API Client
export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Tells browser to send HTTP-only cookies (refreshToken)
  headers: {
    "Content-Type": "application/json",
  },
});

// Refresh Token API Client, Avoids interceptor recursion loops
const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

//if many requests are made while the accessToken is expired,
// we want to avoid sending multiple refresh requests to the backend.
let refreshPromise: Promise<string> | null = null;

export function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post<{ accessToken: string }>(API_ROUTES.AUTH.REFRESH)
      .then((res) => {
        const newToken = res.data.accessToken;
        if (!newToken) {
          throw new Error("Refresh response did not include an access token.");
        }
        useAuthStore.getState().setAccessToken(newToken);
        return newToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

// ==========================================
// REQUEST INTERCEPTOR: Attach JWT Bearer
// ==========================================
//A request interceptor executes before sending an API request.
// Get the current access token from Zustand, Check whether a token exists.
// Attach it to the Authorization header, Return the modified request configuration.
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// ==========================================
// RESPONSE INTERCEPTOR: Handle 401 & Silent Refresh
// ==========================================
//A response interceptor executes after receiving an API response.

apiClient.interceptors.response.use(
  (response) => response, // Any status code 2xx passes through
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // If no request config or not a 401 error, reject immediately
    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Never retry login, register, or refresh endpoints (prevents infinite redirect loops)
    const isAuthEndpoint =
      originalRequest.url?.includes("/auth/login") ||
      originalRequest.url?.includes("/auth/refresh");
    if (isAuthEndpoint || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // If a refresh is already in progress, wait for it; otherwise start a new one
      const newToken = await refreshAccessToken();

      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      // Refresh token is expired or revoked -> Log the user out cleanly
      useAuthStore.getState().clearSession();
      window.location.href = "/login";
      return Promise.reject(refreshError);
    }
  },
);
