import axios from "axios";
import { refreshToken } from "@/features/auth/api/refresh.api";
import { ROUTES } from "@/shared/constants/routes";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Skip interceptor for refresh token requests to avoid infinite loop
        if (originalRequest.url?.includes(API_ENDPOINTS.REFRESH)) {
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                await refreshToken();
                return api(originalRequest);
            } catch (err) {
                window.location.href = ROUTES.LOGIN;
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    },
);
