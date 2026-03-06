import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateDoctorAvailability } from "../api/doctor-availability.api";
import type { UpdateAvailabilityPayload } from "../types/doctor-availability.types";
import { toast } from "sonner";

export const useUpdateAvailability = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: UpdateAvailabilityPayload }) =>
            updateDoctorAvailability(id, payload),
        onSuccess: () => {
            toast.success("Availability updated successfully");
            void qc.invalidateQueries({ queryKey: ["doctor-availability"] });
        },
        onError: () => {
            toast.error("Failed to update availability");
        },
    });
};
