import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import NotFound from "@/pages/NotFound";
import { PatientsLanding } from "@/pages/PatientsLanding";


export const router = createBrowserRouter([
    {
        path: ROUTES.PATIENTS,
        element: <PatientsLanding />,
    },
    { path: "*", element: <NotFound /> },

]);
