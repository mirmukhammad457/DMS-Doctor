import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDoctorAvailability } from "../api/doctor-availability.api";
import type { CreateAvailabilityPayload } from "../types/doctor-availability.types";
import { toast } from "sonner";

export const useCreateAvailability = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateAvailabilityPayload) => createDoctorAvailability(payload),
        onSuccess: () => {
            toast.success("Availability saved successfully");
            void qc.invalidateQueries({ queryKey: ["doctor-availability"] });
        },
        onError: () => {
            toast.error("Failed to save availability");
        },
    });
};
