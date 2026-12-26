const API_URL = import.meta.env.VITE_API_URL;

export const getProducts = async (token, pagedata, endpoint) => {
    console.log(endpoint)
    const response = await fetch(
        `${API_URL}/products/${endpoint}?page=${pagedata.page}&size=${pagedata.size}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const text = await response.text();

    console.log("STATUS:", response.status);
    console.log("RAW RESPONSE:", text);

    if (!response.ok) {
        throw new Error(text || "Failed to get products");
    }

    return text ? JSON.parse(text) : null;
};
    