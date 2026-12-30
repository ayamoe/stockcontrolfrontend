
import api from "../api";

export const itemStatus = async () => {
    const data = await api("/products/items/status", {
        method: "GET"
    });

    console.log(data);
    return data;
};
