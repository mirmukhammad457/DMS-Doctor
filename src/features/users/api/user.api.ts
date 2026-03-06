import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/types/api.types";
import type { Role, User } from "../types/user.types";

export async function getUsers(role: Role = "DOCTOR"): Promise<BaseSuccessResponse<User[]>> {
    const response = await api.get<BaseSuccessResponse<User[]>>(API_ENDPOINTS.USERS, {
        params: { role },
    });
    return response.data;
}
