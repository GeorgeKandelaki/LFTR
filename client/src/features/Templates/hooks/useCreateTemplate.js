import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTemplate as createTemplateAPI } from "../services/templateService";
import toast from "react-hot-toast";

export default function useCreateTemplate() {
    const queryClient = useQueryClient();

    const {
        mutate: createTemplate,
        isPending: isCreatingTemplate,
        error,
    } = useMutation({
        mutationFn: createTemplateAPI,
        onSuccess: (data) => {
            toast.success("Template Successfully Deleted!");
            queryClient.invalidateQueries({ queryKey: ["templates"] });
        },
        onError: (data) => {
            toast.error("Couldn't delete Template. try again later!");
        },
    });

    return { createTemplate, isCreatingTemplate, error };
}
