import { createBrowserRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { PatientsLanding } from "@/pages/PatientsLanding";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <PatientsLanding />,
    },
    { path: "*", element: <NotFound /> },

]);
