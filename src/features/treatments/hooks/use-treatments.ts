import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createTreatment,
    deleteTreatment,
    getAppointment,
    getAppointmentTreatments,
    getPatientTreatmentHistory,
    getProcedures,
    updateTreatment,
} from "../api/treatments";
import type { UpdateTreatmentDto } from "../types/treatments.types";

export const useAppointmentTreatments = (appointmentId: string) => {
    return useQuery({
        queryKey: ["treatments", appointmentId],
        queryFn: () => getAppointmentTreatments(appointmentId),
        enabled: !!appointmentId,
        select: (res) => res.data,
    });
};

export const usePatientTreatmentHistory = (appointmentId: string) => {
    return useQuery({
        queryKey: ["treatment-history", appointmentId],
        queryFn: () => getPatientTreatmentHistory(appointmentId),
        enabled: !!appointmentId,
        select: (res) => res.data,
    });
};

export const useCreateTreatment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTreatment,
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["treatments", variables.appointmentId],
            });

            queryClient.invalidateQueries({
                queryKey: ["treatment-history"],
            });
        },
    });
};

export const useUpdateTreatment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: UpdateTreatmentDto }) =>
            updateTreatment(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["treatments"] });
            queryClient.invalidateQueries({ queryKey: ["treatment-history"] });
        },
    });
};

export const useDeleteTreatment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTreatment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["treatments"] });
            queryClient.invalidateQueries({ queryKey: ["treatment-history"] });
        },
    });
};

export const useTreatedTeeth = (appointmentId: string) => {
    const response = usePatientTreatmentHistory(appointmentId);

    const teeth = new Set<number>();

    response?.data?.forEach((treatment) => {
        teeth.add(treatment.toothNumber);
    });

    return teeth;
};

export const useProcedures = () => {
    return useQuery({
        queryKey: ["procedures"],
        queryFn: getProcedures,
        select: (res) => res.data,
    });
};

export const useAppointment = (appointmentId: string) => {
    return useQuery({
        queryKey: ["appointment", appointmentId],
        queryFn: () => getAppointment(appointmentId),
        enabled: !!appointmentId,
        select: (res) => res.data,
    });
};
