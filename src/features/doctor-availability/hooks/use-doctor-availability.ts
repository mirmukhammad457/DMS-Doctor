import { useQuery } from "@tanstack/react-query";
import { getDoctorAvailability } from "../api/doctor-availability.api";
import type { DoctorAvailability } from "../types/doctor-availability.types";
import type { BaseSuccessResponse } from "@/types/api.types";

export const useDoctorAvailability = (clinicId: string, doctorId: string) =>
    useQuery<BaseSuccessResponse<DoctorAvailability | null>>({
        queryKey: ["doctor-availability", clinicId, doctorId],
        queryFn: () => getDoctorAvailability(clinicId, doctorId),
        enabled: !!clinicId && !!doctorId,
    });
