import { DateTime } from "luxon";

export function formatAppointmentDate(iso: string): string {
    return DateTime.fromISO(iso).toFormat("MMMM d, yyyy");
}

export function formatAppointmentDateShort(iso: string): string {
    return DateTime.fromISO(iso).toFormat("d MMM");
}

export function getDayOfWeek(iso: string): string {
    return DateTime.fromISO(iso).toFormat("cccc");
}

export function formatTime(iso: string): string {
    return DateTime.fromISO(iso).toFormat("hh:mm a");
}
