import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { CreateTreatmentDto, UpdateTreatmentDto } from "../types/treatments.types";
import type { Appointment, Procedure, Treatment } from "@/types/dental.types";
import type { BaseSuccessResponse } from "@/types/api.types";

export const getAppointmentTreatments = async (
    appointmentId: string,
): Promise<BaseSuccessResponse<Treatment[]>> => {
    const response = await api.get<BaseSuccessResponse<Treatment[]>>(
        `${API_ENDPOINTS.TREATMENTS}/appointment/${appointmentId}`,
    );

    return response.data;
};

export const createTreatment = async (payload: CreateTreatmentDto) => {
    const response = await api.post<BaseSuccessResponse<Treatment>>(
        API_ENDPOINTS.TREATMENTS,
        payload,
    );

    return response.data;
};

export const getPatientTreatmentHistory = async (appointmentId: string) => {
    const response = await api.get<BaseSuccessResponse<Treatment[]>>(
        `${API_ENDPOINTS.TREATMENTS}/history/${appointmentId}`,
    );

    return response.data;
};

export const updateTreatment = async (id: string, payload: UpdateTreatmentDto) => {
    const response = await api.patch<BaseSuccessResponse<Treatment>>(
        `${API_ENDPOINTS.TREATMENTS}/${id}`,
        payload,
    );

    return response.data;
};

export const deleteTreatment = async (id: string) => {
    const response = await api.delete<BaseSuccessResponse<Treatment>>(
        `${API_ENDPOINTS.TREATMENTS}/${id}`,
    );

    return response.data;
};

export const getProcedures = async (): Promise<BaseSuccessResponse<Procedure[]>> => {
    const response = await api.get<BaseSuccessResponse<Procedure[]>>(API_ENDPOINTS.PROCEDURES);

    return response?.data;
};

export const getAppointment = async (appointmentId: string) => {
    const response = await api.get<BaseSuccessResponse<Appointment>>(
        `${API_ENDPOINTS.APPOINTMENTS}/${appointmentId}`,
    );

    return response?.data;
};
