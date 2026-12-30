
import api from "./api";

// GET All Permissions
export const getPermission = async () => {
    const data = await api("/permission/viewall", {
        method: "GET"
    });

    return data;
};

// POST Assign Role Permission
export const asignRolePermission = async (data) => {
    console.log("PERMISSION DATA:", data);

    await api("/auth/rolepermission", {
        method: "POST",
        body: JSON.stringify(data)
    });

    return "Successfully Assigned Permission";
};
