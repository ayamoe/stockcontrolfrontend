
import api from "../api";

// GET Users
export const getUsers = async (user) => {
    const data = await api(`/auth/${user}`, {
        method: "GET"
    });

    return data;
};

// POST Add User
export const addUsers = async (data) => {
    console.log(data);

    const result = await api("/login/register", {
        method: "POST",
        body: JSON.stringify({
            name: data.name,
            username: data.username,
            password: data.password,
            requestRole: {
                name: data.role
            }
        })
    });

    return result;
};
