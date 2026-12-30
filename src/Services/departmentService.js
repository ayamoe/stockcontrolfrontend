
import api from "./api";

// GET Department
export const getDepartment = async () => {
    const data = await api("/dept/read", {
        method: "GET"
    });

    console.log("DEPARTMENT DATA:", data);

    return data;
};

// POST Create Department
export const createDepartment = async (name, location) => {
    const data = await api("/dept/create", {
        method: "POST",
        body: JSON.stringify({
            name,
            location
        })
    });

    return data;
};
