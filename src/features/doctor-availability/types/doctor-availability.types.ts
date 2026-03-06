export type Day =
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";

export type TimeSlot = {
    id: string;
    start: string;
    end: string;
};

export type ServerTimeSlot = Omit<TimeSlot, "id">;

export type WeeklyAvailability = Partial<Record<Day, TimeSlot[]>>;

export type ServerWeeklyAvailability = Partial<Record<Day, ServerTimeSlot[]>>;

export type DoctorAvailability = {
    id: string;
    doctorId: string;
    clinicId: string;
    weeklyAvailability: ServerWeeklyAvailability;
    createdDate: string;
    updatedDate: string;
};

export type CreateAvailabilityPayload = {
    clinicId: string;
    doctorId?: string;
    weeklyAvailability: ServerWeeklyAvailability;
};

export type UpdateAvailabilityPayload = {
    weeklyAvailability: ServerWeeklyAvailability;
};
