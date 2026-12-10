import axios from "axios";
import { API } from "../../../shared/utils/constants";
import toast from "react-hot-toast";

export async function getUser() {
    try {
        const response = await axios({ method: "get", url: `${API}/users/me`, withCredentials: true });

        return response.data.data.user;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}

export async function updateProfile(updateObj) {
    try {
        const response = await axios({
            method: "patch",
            url: `${API}/users/me/updateUser`,
            data: updateObj,
            withCredentials: true,
        });

        return response.data;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}

export async function updatePassword({ cur, pass, confirm }) {
    try {
        const response = await axios({
            method: "patch",
            url: `${API}/users/me/updatePassword`,
            data: { currentPassword: cur, newPassword: pass, confirmPassword: confirm },
            withCredentials: true,
        });

        return response.data;
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || err.message);
        throw err;
    }
}
