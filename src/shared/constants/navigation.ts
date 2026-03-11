import { LayoutDashboard, CalendarDays, CalendarClock } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
    title: string;
    path: string;
    icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
    {
        title: "Dashboard",
        path: ROUTES.ROOT,
        icon: LayoutDashboard,
    },
    {
        title: "Appointments",
        path: ROUTES.APPOINTMENTS,
        icon: CalendarClock,
    },
    {
        title: "Doctor Availability",
        path: ROUTES.DOCTOR_AVAILABILITY,
        icon: CalendarDays,
    },
];
