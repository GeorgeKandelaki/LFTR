import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "../services/profileService";

export default function useUpdateProfile() {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: updateProfile,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
            toast.success("User successfully modified.");
        },
        onError: (err) => {
            console.log(err);
            toast.error("Can't update. Try again later.");
        },
    });

    return { mutate, isPending, error };
}
