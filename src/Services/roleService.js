
import api from "./api";

// POST Add Role
export const addRole = async (name) => {
    const data = await api("/auth/role", {
        method: "POST",
        body: JSON.stringify({
            name
        })
    });

    return data;
};

// GET All Roles
export const getRole = async () => {
    const data = await api("/role/view", {
        method: "GET"
    });

    console.log(data);

    return data;
};
