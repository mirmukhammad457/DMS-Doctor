import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";

export const logout = async (): Promise<void> => {
    await api.post(API_ENDPOINTS.LOGOUT);
};
