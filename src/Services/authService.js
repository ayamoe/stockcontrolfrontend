
import api from "./api";

export const authLogin = async (username, password) => {
    const data = await api("/login/login", {
        method: "POST",
        body: JSON.stringify({
            username,
            password
        })
    });

    console.log(data);

    return data;
};
