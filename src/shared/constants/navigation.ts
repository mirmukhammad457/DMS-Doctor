import { LayoutDashboard, CalendarDays } from "lucide-react";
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
        title: "Doctor Availability",
        path: ROUTES.DOCTOR_AVAILABILITY,
        icon: CalendarDays,
    },
];
