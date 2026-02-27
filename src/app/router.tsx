import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import PatientsLanding from "@/pages/PatientsLanding";
import NotFound from "@/pages/NotFound";


export const router = createBrowserRouter([
    {
        path: ROUTES.PATIENTS,
        element: <PatientsLanding />,
    },
    { path: "*", element: <NotFound /> },

]);
