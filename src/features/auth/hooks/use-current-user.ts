import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../api/me.api";
import type { BaseSuccessResponse } from "@/types/api.types";
import type { UserResponse } from "@/features/auth/types/auth.types";

export const useCurrentUser = (options?: { enabled?: boolean }) =>
    useQuery<BaseSuccessResponse<UserResponse>>({
        queryKey: ["current-user"],
        queryFn: getCurrentUser,
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: false,
        ...options,
    });
