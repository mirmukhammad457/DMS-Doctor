import { api } from "@/shared/api/axios";
import type { LoginDto } from "@/features/auth/types/auth.types";
import type { BaseSuccessResponse } from "@/types/api.types";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";

export const login = async (data: LoginDto): Promise<BaseSuccessResponse<null>> => {
    const response = await api.post<BaseSuccessResponse<null>>(API_ENDPOINTS.LOGIN, data);
    return response.data;
};
