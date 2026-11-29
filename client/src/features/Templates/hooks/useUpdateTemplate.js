import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTemplate as updateTemplateAPI } from "../services/templateService";
import toast from "react-hot-toast";

export default function useUpdateTemplate() {
    const queryClient = useQueryClient();

    const {
        mutate: updateTemplate,
        isPending: isUpdatingTemplate,
        error,
    } = useMutation({
        mutationFn: updateTemplateAPI,
        onSuccess: (data) => {
            toast.success("Template Successfully Deleted!");
            queryClient.invalidateQueries({ queryKey: ["templates"] });
        },
        onError: (data) => {
            toast.error("Couldn't delete Template. try again later!");
        },
    });

    return { updateTemplate, isUpdatingTemplate, error };
}
