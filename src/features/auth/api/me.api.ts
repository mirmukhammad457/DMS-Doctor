import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/types/api.types";
import type { UserResponse } from "@/features/auth/types/auth.types";

export const getCurrentUser = async () => {
    const response = await api.get<BaseSuccessResponse<UserResponse>>(API_ENDPOINTS.USER_ME);
    return response.data;
};
