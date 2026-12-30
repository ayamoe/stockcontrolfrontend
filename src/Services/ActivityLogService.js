
import api from "./api";

export const getActivityLog = async () => {
    const data = await api("/activitylog", {
        method: "GET"
    });

    return data;
};
