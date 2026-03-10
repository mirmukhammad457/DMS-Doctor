import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";
import { toast } from "sonner";
import { logout } from "@/features/auth/api/logout.api";
import { ROUTES } from "@/shared/constants/routes";
import type { BaseErrorResponse } from "@/types/api.types";

export const useLogout = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation<void, AxiosError<BaseErrorResponse>>({
        mutationFn: logout,
        onSuccess: () => {
            queryClient.removeQueries();
            navigate(ROUTES.LOGIN, { replace: true });
        },
        onError: (error) => {
            toast("Logout failed", {
                description: error.response?.data?.message || "Something went wrong",
            });
            queryClient.removeQueries();
            navigate(ROUTES.LOGIN, { replace: true });
        },
    });
};
