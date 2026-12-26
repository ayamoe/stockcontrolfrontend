
import productConfig from "../config/productConfig";

const API_URL = import.meta.env.VITE_API_URL;

export const setProducts = async (token, data, pagename) => {

    const config = productConfig[pagename];

    if (!config) {
        throw new Error(`Unknown product type: ${pagename}`);
    }
    let payload = {};
    if (pagename === "ittools" || pagename === "cable"){
       payload = {...config.fields(data)}
    }
    else {
        payload = {
            item: {
            name: data.item.name,
            sn: data.item.sn,
            model: data.item.model,
            condition: data.item.condition,
            status: data.item.status,
            warrantyexpiry: data.item.warrantyExpiry,
            remarks: data.item.remarks,
            createDate: data.item.createDate
        },

        ...config.fields(data)
        }
    }
   
    console.log("PAYLOAD:", payload);

    const response = await fetch(
        `${API_URL}${config.endpoint}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to add products");
    }

    return result;
}
export const updateProducts = async (token, data, pagename,id) => {

    const config = productConfig[pagename];

    if (!config) {
        throw new Error(`Unknown product type: ${pagename}`);
    }
    let payload = {};
    if (pagename === "ittools" || pagename === "cable"){
       payload = {...config.fields(data)}
    }
    else {
        payload = {
            item: {
            id : data.item.id,
            name: data.item.name,
            sn: data.item.sn,
            model: data.item.model,
            condition: data.item.condition,
            status: data.item.status,
            warrantyexpiry: data.item.warrantyExpiry,
            remarks: data.item.remarks,
            createDate: data.item.createDate
        },

        ...config.fields(data)
        }
    }
   
    console.log("PAYLOAD:", payload);

    const response = await fetch(
        `${API_URL}${config.endpoint}/${id}`,
        {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to add products");
    }

    return result;
};

