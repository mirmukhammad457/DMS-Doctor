import { useMutation } from "@tanstack/react-query";
import { login } from "@/features/auth/api/login.api";
import type { LoginDto } from "@/features/auth/types/auth.types";
import type { BaseSuccessResponse } from "@/types/api.types";
import type { AxiosError } from "axios";
import type { ApiError } from "@/types/api-error.types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

export const useLogin = () => {
    const navigate = useNavigate();
    return useMutation<BaseSuccessResponse<null>, AxiosError<ApiError>, LoginDto>({
        mutationFn: login,
        onSuccess: (data) => {
            toast("Success", {
                description: data.message,
            });
            navigate(ROUTES.ROOT);
        },
        onError: (error) => {
            toast("Login failed", {
                description: error.response?.data?.message || "Something went wrong",
            });
        },
    });
};
