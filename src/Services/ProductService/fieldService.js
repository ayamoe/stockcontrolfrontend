
const commonFields = [
    { name: "item.name", label: "Name", type: "text" },
    { name: "item.model", label: "Model", type: "text" },
    { name: "item.sn", label: "Serial Number", type: "text" },
    { name: "item.condition", label: "Condition", type: "text" },
    { name: "item.status", label: "Status", type: "text" },
    { name: "item.warrantyExpiry", label: "Warranty Expiry", type: "date" },
    { name: "item.remarks", label: "Remarks", type: "text" },
    { name: "item.createDate", label: "Create Date", type: "date" }
];

const categoryFields = {
      server: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "serverType", label: "Server Type", type: "text" },
        { name: "cpu", label: "CPU", type: "text" },
        { name: "cpuCount", label: "CPU Count", type: "number" },
        { name: "ram", label: "RAM", type: "text" },
        { name: "storageCapacity", label: "Storage Capacity", type: "text" },
        { name: "raidType", label: "RAID Type", type: "text" },
        { name: "operatingSystem", label: "Operating System", type: "text" },
        { name: "ipAddress", label: "IP Address", type: "text" },
        { name: "hostName", label: "Host Name", type: "text" }
    ],
    computer: [
        { name: "assetId",  label: "FixedAsset",type: "text"},
        { name: "hostName", label: "Host Name", type: "text" },
        { name: "ram", label: "RAM", type: "text" },
        { name: "cpu", label: "CPU", type: "text" },
        { name: "ssd", label: "SSD", type: "text" },
        { name: "graphic", label: "Graphic", type: "text" },
        { name: "type", label: "Type", type: "text" },
        { name: "macAddress", label: "MAC Address", type: "text" },
        { name: "screenSize", label: "Screen Size", type: "text" }
    ],
    monitor: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "screenSize", label: "Screen Size", type: "text" },
        { name: "resolution", label: "Resolution", type: "text" },
        { name: "port", label: "Ports", type: "text" }
    ],
       printer: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "printTechnology", label: "Print Technology", type: "text" },
        { name: "printerType", label: "Printer Type", type: "text" },
        { name: "colorType", label: "Color Type", type: "text" },
        { name: "connectivity", label: "Connectivity", type: "text" },
        { name: "inkModel", label: "Ink / Toner Model", type: "text" },
        { name: "pageCount", label: "Page Count", type: "number" }
    ],

    ups: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "capacityVA", label: "Capacity (VA)", type: "number" },
        { name: "capacityWatt", label: "Capacity (Watt)", type: "number" },
        { name: "batteryCount", label: "Battery Count", type: "number" },
        { name: "batteryCapacity", label: "Battery Capacity", type: "text" },
        { name: "backTime", label: "Backup Time (Minutes)", type: "number" }
    ],
    
    mobiledevice: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "deviceType", label: "Device Type", type: "text" },
        { name: "operationSystem", label: "Operating System", type: "text" },
        { name: "ram", label: "RAM", type: "text" },
        { name: "storageCapacity", label: "Storage Capacity", type: "text" },
        { name: "imei", label: "IMEI", type: "text" }
    ],

     networkDevice: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "managementType", label: "Management Type", type: "text" },
        { name: "portCount", label: "Port Count", type: "number" },
        { name: "portSpeed", label: "Port Speed", type: "text" },
        { name: "macAddress", label: "MAC Address", type: "text" },
        { name: "firmwareVersion", label: "Firmware Version", type: "text" },
        { name: "deviceType", label: "Device Type", type: "text" }
    ],

    cctv: [
        { name: "assetId", label: "Asset ID", type: "text" },
        { name: "resolution", label: "Resolution", type: "text" },
        { name: "type", label: "Camera Type", type: "text" },
        { name: "indoorOutdoor", label: "Indoor / Outdoor", type: "text" },
        { name: "connectivity", label: "Connectivity", type: "text" },
        { name: "macAddress", label: "MAC Address", type: "text" }
    ],
     nvrdvr : [
        {name : "assetId", label : "AssetID", type : "text"},
        {name : "channelCapacity" , label : "Channel" ,type : "text"},
        {name : "storageCapacity", label : "Storage Capacity", type : "Text"},
        {name : "storageCount" , label :  " Storage Count", type : "Number"},
        {name : "networkPort", label : "Ports", type : "Number"},

    ],

    
    pabx : [
         { name : "assetId", label : "Asset ID", type: "text"},
        { name: "item.name", label: "Name", type: "text" },
        { name: "item.model", label: "Model", type: "text" },
        { name: "item.sn", label: "Serial Number", type: "text" },
        { name : "extNumber", label : "Extension Number", type: "Number"}
    ],

 
    tv: [
        { name: "screenSize", label: "Screen Size", type: "text" },
        { name: "resolution", label: "Resolution", type: "text" },
        { name: "hdmiPorts", label: "HDMI Ports", type: "number" },
        { name: "usbPorts", label: "USB Ports", type: "number" },
        { name: "wifiSupported", label: "Wi-Fi Supported", type: "checkbox" },
        { name: "powerConsumption", label: "Power Consumption (Watt)", type: "number" }
    ],

    storageDevice: [
        { name: "storageCapacity", label: "Storage Capacity", type: "text" },
        { name: "storageType", label: "Storage Type", type: "text" },
        { name: "driveHealth", label: "Drive Health", type: "text" },
        { name: "interfaceType", label: "Interface Type", type: "text" }
    ],

    computerParts: [
        { name: "partType", label: "Part Type", type: "text" },
        { name: "capacity", label: "Capacity", type: "text" },
        { name: "installationStatus", label: "Installation Status", type: "text" }
    ],

    accessory: [
        { name: "accessoriesType", label: "Accessory Type", type: "text" },
        { name: "connectionType", label: "Connection Type", type: "text" },
        { name: "WiredWireless", label: "Wired / Wireless", type: "checkbox" },
        { name: "compatibaleDevice", label: "Compatible Device", type: "text" }
    ],

    itTools: [
        { name: "toolType", label: "Tool Type", type: "text" },
        { name: "model", label: "Model", type: "text" },
        { name: "condition", label: "Condition", type: "text" },
        { name: "quantity", label: "Quantity", type: "number" }
    ],

    cable: [
        { name: "cableType", label: "Cable Type", type: "text" },
        { name: "cableCategory", label: "Cable Category", type: "text" },
        { name: "length", label: "Length", type: "number" },
        { name: "lengthUnit", label: "Length Unit", type: "text" },
        { name: "connectorType", label: "Connector Type", type: "text" },
        { name: "shielded", label: "Shielded", type: "checkbox" },
        { name: "color", label: "Color", type: "text" },
        { name: "quantity", label: "Quantity", type: "number" }
    ]
   
};

const userFields = {
    user: [
        { name: "name", label: "Name", type: "text" },
        { name: "username", label: "Username", type: "text" },
        { name: "role.name", label: "Role", type: "text" }
    ]
};

const activityLogFields = [
    { name: "user.name", label: "User", type: "text" },
    { name: "item.name", label: "Item", type: "text" },
    { name: "action", label: "Action", type: "text" },
    { name: "actionDate", label: "Action Date", type: "datetime-local" },
    { name: "remarks", label: "Remarks", type: "text" }
];

const assignmentFields = [
    { name: "item.name", label: "Item", type: "text" },
    { name: "user.name", label: "User", type: "text" },
    { name: "quantity", label: "Quantity", type: "number" },
    { name: "fromDept.name", label: "From Department", type: "text" },
    { name: "toDept.name", label: "To Department", type: "text" },
    { name: "assignmentDate", label: "Assignment Date", type: "date" },
    { name: "currentUser", label: "Current User", type: "text" },
    { name: "receiveUser", label: "Receive User", type: "text" },
    { name: "remarks", label: "Remarks", type: "text" }
];

export const getFields = (pagename) => {
    if (pagename === "items") {
        return commonFields;
    }

    if (pagename === "users") {
        return userFields.user;
    }

    if (pagename === "activity" || pagename === "useractivity") {
        return activityLogFields;
    }

    if (pagename === "assignment" || pagename === "assignmenttable") {
        return assignmentFields;
    }

    return [
        
        ...(categoryFields[pagename] || [])
    ];
};
