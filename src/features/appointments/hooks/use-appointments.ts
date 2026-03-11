import { useQuery } from "@tanstack/react-query";
import { getAppointments } from "../api/appointments.api";
import type { BaseSuccessResponse } from "@/types/api.types";
import type { Appointment, GetAppointmentsParams } from "../types/appointment.types";

export const APPOINTMENTS_QUERY_KEY = "appointments";

export const useAppointments = (params?: GetAppointmentsParams) =>
    useQuery<BaseSuccessResponse<Appointment[]>>({
        queryKey: [APPOINTMENTS_QUERY_KEY, params],
        queryFn: () => getAppointments(params),
    });
