import { useQuery } from "@tanstack/react-query";
import { getUser } from "../services/profileService";

export default function useFetchUser() {
    const {
        data: user,
        isPending,
        error,
    } = useQuery({
        queryKey: ["user"],
        queryFn: getUser,
        staleTime: 1000 * 60 * 3,
        gcTime: 1000 * 60 * 3,
    });

    return { user, isPending, error };
}
