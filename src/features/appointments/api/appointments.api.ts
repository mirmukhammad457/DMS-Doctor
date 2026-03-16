import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/types/api.types";
import type {
    Appointment,
    GetAppointmentsParams,
    UpdateAppointmentStatusPayload,
} from "../types/appointment.types";

export async function getAppointments(
    params?: GetAppointmentsParams,
): Promise<BaseSuccessResponse<Appointment[]>> {
    const response = await api.get<BaseSuccessResponse<Appointment[]>>(API_ENDPOINTS.APPOINTMENTS, {
        params,
    });
    return response.data;
}

export async function updateAppointmentStatus(
    appointmentId: string,
    payload: UpdateAppointmentStatusPayload,
): Promise<BaseSuccessResponse<Appointment>> {
    const response = await api.patch<BaseSuccessResponse<Appointment>>(
        `${API_ENDPOINTS.APPOINTMENTS}/${appointmentId}/status`,
        payload,
    );
    return response.data;
}
