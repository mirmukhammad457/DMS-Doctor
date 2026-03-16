import { api } from "@/shared/api/axios";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { BaseSuccessResponse } from "@/types/api.types";
import type {
    Day,
    TimeSlot,
    ServerTimeSlot,
    DoctorAvailability,
    WeeklyAvailability,
    ServerWeeklyAvailability,
    CreateAvailabilityPayload,
    UpdateAvailabilityPayload,
} from "../types/doctor-availability.types";

/** Shape the backend actually returns (slots wrapped in { slots: [...] }) */
type RawWeeklyAvailability = Record<string, { slots: ServerTimeSlot[] }>;
type RawDoctorAvailability = Omit<DoctorAvailability, "weeklyAvailability"> & {
    weeklyAvailability: RawWeeklyAvailability;
};

/**
 * Helper to unwrap backend structure { slots: [...] } into flat array
 */
function unwrapAvailability(
    availability: Record<string, { slots: ServerTimeSlot[] }>,
): WeeklyAvailability {
    if (!availability) return {};
    const transformed: WeeklyAvailability = {};
    for (const [day, value] of Object.entries(availability)) {
        transformed[day as Day] = value.slots.map(
            (slot): TimeSlot => ({
                ...slot,
                id: crypto.randomUUID(),
            }),
        );
    }
    return transformed;
}

/**
 * Helper to wrap flat array into backend structure { slots: [...] }
 */
function wrapAvailability(availability: ServerWeeklyAvailability) {
    if (!availability) return availability;
    const transformed: Record<string, { slots: Pick<ServerTimeSlot, "start" | "end">[] }> = {};
    for (const [day, slots] of Object.entries(availability)) {
        if (slots) {
            transformed[day] = {
                slots: slots.map(({ start, end }) => ({ start, end })),
            };
        }
    }
    return transformed;
}

export async function getDoctorAvailability(
    clinicId: string,
    doctorId: string,
): Promise<BaseSuccessResponse<DoctorAvailability | null>> {
    const response = await api.get<BaseSuccessResponse<RawDoctorAvailability | null>>(
        API_ENDPOINTS.DOCTOR_AVAILABILITY,
        { params: { clinicId, doctorId } },
    );

    if (!response.data.data) return response.data as BaseSuccessResponse<null>;

    return {
        ...response.data,
        data: {
            ...response.data.data,
            weeklyAvailability: unwrapAvailability(response.data.data.weeklyAvailability),
        },
    };
}

export async function createDoctorAvailability(
    payload: CreateAvailabilityPayload,
): Promise<BaseSuccessResponse<DoctorAvailability>> {
    const response = await api.post<BaseSuccessResponse<RawDoctorAvailability>>(
        API_ENDPOINTS.DOCTOR_AVAILABILITY,
        {
            ...payload,
            weeklyAvailability: wrapAvailability(payload.weeklyAvailability),
        },
    );

    return {
        ...response.data,
        data: {
            ...response.data.data,
            weeklyAvailability: unwrapAvailability(response.data.data.weeklyAvailability),
        },
    };
}

export async function updateDoctorAvailability(
    id: string,
    payload: UpdateAvailabilityPayload,
): Promise<BaseSuccessResponse<DoctorAvailability>> {
    const response = await api.put<BaseSuccessResponse<RawDoctorAvailability>>(
        `${API_ENDPOINTS.DOCTOR_AVAILABILITY}/${id}`,
        {
            ...payload,
            weeklyAvailability: wrapAvailability(payload.weeklyAvailability),
        },
    );

    return {
        ...response.data,
        data: {
            ...response.data.data,
            weeklyAvailability: unwrapAvailability(response.data.data.weeklyAvailability),
        },
    };
}
