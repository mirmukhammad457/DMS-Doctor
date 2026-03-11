import type { AppointmentStatus } from "../types/appointment.types";

export const STATUS_BADGE: Record<AppointmentStatus, { label: string; className: string }> = {
    PENDING: {
        label: "Pending",
        className: "bg-amber-50 text-amber-700 border border-amber-200",
    },
    CONFIRMED: {
        label: "Confirmed",
        className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    },
    REJECTED: {
        label: "Rejected",
        className: "bg-red-50 text-red-600 border border-red-200",
    },
    DONE: {
        label: "Done",
        className: "bg-muted text-muted-foreground border border-border",
    },
};
