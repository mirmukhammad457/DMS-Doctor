import type { Day } from "../types/doctor-availability.types";

export const HOUR_START = 0;
export const HOUR_END = 24;
export const TOTAL_HOURS = HOUR_END - HOUR_START;
export const ROW_HEIGHT_PX = 60;

export const DAYS_OF_WEEK: { key: Day; short: string }[] = [
    { key: "monday", short: "Mon" },
    { key: "tuesday", short: "Tue" },
    { key: "wednesday", short: "Wed" },
    { key: "thursday", short: "Thu" },
    { key: "friday", short: "Fri" },
    { key: "saturday", short: "Sat" },
    { key: "sunday", short: "Sun" },
];
