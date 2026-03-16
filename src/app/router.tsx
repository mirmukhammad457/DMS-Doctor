import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "@/pages/login-page";
import { NotFoundPage } from "@/pages/not-found";
import { ROUTES } from "@/shared/constants/routes";
import { AppLayout } from "@/components/app-layout";
import { DoctorAvailabilityPage } from "@/pages/doctor-availability-page";
import { DashboardPage } from "@/pages/Dashboard";
import { TreatmentPage } from "@/pages/treatment-page";
import { AppointmentsPage } from "@/pages/appointments-page";

export const router = createBrowserRouter([
    {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
    },
    {
        element: <AppLayout />,
        children: [
            { path: ROUTES.ROOT, element: <DashboardPage /> },
            { path: ROUTES.APPOINTMENTS, element: <AppointmentsPage /> },
            { path: ROUTES.DOCTOR_AVAILABILITY, element: <DoctorAvailabilityPage /> },
            { path: `${ROUTES.TREATMENTS}/:appointmentId`, element: <TreatmentPage /> },
            { path: "*", element: <NotFoundPage /> },
        ],
    },
]);
