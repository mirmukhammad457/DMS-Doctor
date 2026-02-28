import instance from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/shared/types/api.types";
import type { Dentist } from "@/shared/types/dentist.type";

export interface GetDentistsParams {
    search?: string;
}

export const getDentists = async (
    params: GetDentistsParams
): Promise<BaseSuccessResponse<Dentist[]>> => {
    const response = await instance.get<BaseSuccessResponse<Dentist[]>>(API_ENDPOINTS.DENTISTS, {
        params: {
            search: params.search,
        },
    });

    return response.data;
};