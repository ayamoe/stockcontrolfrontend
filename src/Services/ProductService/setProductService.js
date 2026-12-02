const API_URL = import.meta.env.VITE_API_URL;

const productConfig = {
    items: {
        endpoint : "/products/items",
        fields: (row)=>({
            type: ""
        })
    },
    computer: {
        endpoint: "/products/computer",

        fields: (row) => ({
            assetId: row.assetId,
            hostName: row.hostName,
            ram: row.ram,
            cpu: row.cpu,
            ssd: row.ssd,
            graphic: row.graphic,
            type: row.type,
            macAddress: row.macAddress,
            screenSize :  row.screenSize
        })
    },

    printer: {
        endpoint: "/products/printer",

        fields: (row) => ({
            assetId: row.assetId,
            printTechnology: row.printTechnology,
            printerType: row.printerType,
            colorType : row.colorType,
            connectivity: row.connectivity,
            inkModel: row.inkModel,
            pageCount: Number(row.pageCount)
        })
    },

    monitor: {
        endpoint: "/products/monitor",

        fields: (row) => ({
            
            resolution: row.resolution
        })
    },

    ups: {
        endpoint: "/products/ups",

        fields: (row) => ({
            watt: Number(row.watt)
        })
    },

    cctv: {
        endpoint: "/products/cctv",

        fields: (row) => ({
            name  : row.type
        })
    }
};

export const setProducts = async (token, data, pagename) => {

    const config = productConfig[pagename];

    if (!config) {
        throw new Error(`Unknown product type: ${pagename}`);
    }
    
            const payload = {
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
};