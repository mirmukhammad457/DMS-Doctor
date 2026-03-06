import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/user.api";

const USERS_QUERY_KEY = "users" as const;

export function useUsersQuery(options?: { enabled?: boolean }) {
    return useQuery({
        queryKey: [USERS_QUERY_KEY],
        queryFn: () => getUsers(),
        ...options,
    });
}
