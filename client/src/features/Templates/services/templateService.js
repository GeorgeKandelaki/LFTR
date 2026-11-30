import axios from "axios";
import toast from "react-hot-toast";
import { API } from "../../../shared/utils/constants";

export async function fetchTemplates() {
    try {
        const response = await axios({
            method: "get",
            url: `${API}/workoutTemplates/templates`,
            withCredentials: true,
        });

        return response.data.templates;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}

export async function deleteTemplate(templateId) {
    try {
        await axios({
            method: "delete",
            url: `${API}/workoutTemplates/${templateId}`,
            withCredentials: true,
        });
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}

export async function updateTemplate(updatedTemplate) {
    try {
        const response = await axios({
            method: "patch",
            url: `${API}/workoutTemplates/templates/${updatedTemplate.id}`,
            data: updatedTemplate,
            withCredentials: true,
        });

        return response.data.updatedTemplate;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}

export async function createTemplate(template) {
    try {
        const response = await axios({
            method: "post",
            url: `${API}/workoutTemplates/templates/create`,
            data: template,
            withCredentials: true,
        });

        return response.data.template;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}
