import { useQuery } from "@tanstack/react-query";
import { getDentists } from "../api/dentists.api";

export const useDentists = (search: string) => {
    return useQuery({
        queryKey: ["dentists", search],
        queryFn: () => getDentists({ search }),
        enabled: search.trim().length > 0, // no query if empty
        staleTime: 1000 * 60 * 5, // 5 minutes cache
    });
};