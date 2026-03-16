import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAppointmentStatus } from "../api/appointments.api";
import type { UpdateAppointmentStatusPayload } from "../types/appointment.types";
import { toast } from "sonner";
import { APPOINTMENTS_QUERY_KEY } from "./use-appointments";

export const useUpdateAppointmentStatus = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: ({
            appointmentId,
            payload,
        }: {
            appointmentId: string;
            payload: UpdateAppointmentStatusPayload;
        }) => updateAppointmentStatus(appointmentId, payload),
        onSuccess: (_, { payload }) => {
            const label = payload.status.charAt(0) + payload.status.slice(1).toLowerCase();
            toast.success(`Appointment ${label} successfully`);
            void qc.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY] });
        },
        onError: () => {
            toast.error("Failed to update appointment status");
        },
    });
};
