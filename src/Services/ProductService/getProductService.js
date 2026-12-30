
import api from "../api";

export const getProducts = async (pagedata, endpoint) => {
    console.log("ENDPOINT:", endpoint);

    const data = await api(
        `/products/${endpoint}?page=${pagedata.page}&size=${pagedata.size}`,
        {
            method: "GET"
        }
    );

    console.log("PRODUCT DATA:", data);

    return data;
};
