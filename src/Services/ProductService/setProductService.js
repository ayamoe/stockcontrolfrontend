
import api from "../api";
import productConfig from "../config/productConfig";

// POST Products
export const setProducts = async (data, pagename) => {

    const config = productConfig[pagename];

    if (!config) {
        throw new Error(`Unknown product type: ${pagename}`);
    }

    let payload = {};

    if (pagename === "ittools" || pagename === "cable") {
        payload = {
            ...config.fields(data)
        };
    } else {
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
        };
    }

    console.log("PAYLOAD:", payload);

    const result = await api(config.endpoint, {
        method: "POST",
        body: JSON.stringify(payload)
    });

    return result;
};


// PUT Update Products
export const updateProducts = async (data, pagename, id) => {

    const config = productConfig[pagename];

    if (!config) {
        throw new Error(`Unknown product type: ${pagename}`);
    }

    let payload = {};

    if (pagename === "ittools" || pagename === "cable") {
        payload = {
            ...config.fields(data)
        };
    } else {
        payload = {
            item: {
                id: data.item.id,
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
        };
    }

    console.log("PAYLOAD:", payload);

    const result = await api(`${config.endpoint}/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload)
    });

    return result;
};
