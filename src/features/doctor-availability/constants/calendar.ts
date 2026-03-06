import { DateTime } from "luxon";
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

const SLOT_COLORS = [
    "bg-blue-500/20 border-blue-500/40 text-blue-700 dark:text-blue-300",
    "bg-violet-500/20 border-violet-500/40 text-violet-700 dark:text-violet-300",
    "bg-emerald-500/20 border-emerald-500/40 text-emerald-700 dark:text-emerald-300",
    "bg-amber-500/20 border-amber-500/40 text-amber-700 dark:text-amber-300",
];

export function slotColor(dayIdx: number) {
    return SLOT_COLORS[dayIdx % SLOT_COLORS.length]!;
}

export function toMinutes(time: string): number {
    const parsed = DateTime.fromFormat(time, "HH:mm");
    return parsed.hour * 60 + parsed.minute;
}

export function fmtRange(monday: DateTime): string {
    const sunday = monday.plus({ days: 6 });
    return `${monday.toFormat("dd MMM yyyy")} — ${sunday.toFormat("dd MMM yyyy")}`;
}

export function slotTop(start: string) {
    return ((toMinutes(start) - HOUR_START * 60) / 60) * ROW_HEIGHT_PX;
}

export function slotHeight(start: string, end: string) {
    const diff = toMinutes(end) - toMinutes(start);
    return Math.max(diff / 60, 0.25) * ROW_HEIGHT_PX;
}
