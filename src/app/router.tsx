import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "@/pages/login-page";
import { NotFoundPage } from "@/pages/not-found";
import { ROUTES } from "@/shared/constants/routes";
import { AppLayout } from "@/components/app-layout";
import { DoctorAvailabilityPage } from "@/pages/doctor-availability-page";
import { DashboardPage } from "@/pages/Dashboard";

export const router = createBrowserRouter([
    {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
    },
    {
        element: <AppLayout />,
        children: [
            { path: ROUTES.ROOT, element: <DashboardPage /> },
            { path: ROUTES.DOCTOR_AVAILABILITY, element: <DoctorAvailabilityPage /> },
            { path: "*", element: <NotFoundPage /> },
        ],
    },
]);
