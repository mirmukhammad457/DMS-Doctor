import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/types/api.types";

export const refreshToken = async (): Promise<BaseSuccessResponse<null>> => {
    const response = await api.post<BaseSuccessResponse<null>>(API_ENDPOINTS.REFRESH);
    return response.data;
};
