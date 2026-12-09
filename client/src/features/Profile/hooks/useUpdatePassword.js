import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePassword } from "../services/profileService";

export default function useUpdatePassword() {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: updatePassword,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
            toast.success("User successfully modified.");
        },
        onError: (err) => {
            toast.error("Can't update. Try again later.");
        },
    });

    return { mutate, isPending, error };
}
