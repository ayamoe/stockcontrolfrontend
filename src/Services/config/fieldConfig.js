const commonFields = [
    { id: "common1", name: "item.name", label: "Name", type: "text" },
    { id: "common2", name: "item.model", label: "Model", type: "text" },
    { id: "common3", name: "item.sn", label: "Serial Number", type: "text" },
    { id: "common4", name: "item.condition", label: "Condition", type: "text" },
    { id: "common5", name: "item.status", label: "Status", type: "text" },
    { id: "common6", name: "item.warrantyExpiry", label: "Warranty Expiry", type: "date" },
    { id: "common7", name: "item.remarks", label: "Remarks", type: "text" },
    { id: "common8", name: "item.createDate", label: "Create Date", type: "date" }
];

const categoryFields = {
    server: [
        { id: "server1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "server2", name: "serverType", label: "Server Type", type: "text" },
        { id: "server3", name: "cpu", label: "CPU", type: "text" },
        { id: "server4", name: "cpuCount", label: "CPU Count", type: "number" },
        { id: "server5", name: "ram", label: "RAM", type: "text" },
        { id: "server6", name: "storageCapacity", label: "Storage Capacity", type: "text" },
        { id: "server7", name: "raidType", label: "RAID Type", type: "text" },
        { id: "server8", name: "operatingSystem", label: "Operating System", type: "text" },
        { id: "server9", name: "ipAddress", label: "IP Address", type: "text" },
        { id: "server10", name: "hostName", label: "Host Name", type: "text" }
    ],

    computer: [
        { id: "computer1", name: "assetId", label: "FixedAsset", type: "text" },
        { id: "computer2", name: "hostName", label: "Host Name", type: "text" },
        { id: "computer3", name: "ram", label: "RAM", type: "text" },
        { id: "computer4", name: "cpu", label: "CPU", type: "text" },
        { id: "computer5", name: "ssd", label: "SSD", type: "text" },
        { id: "computer6", name: "graphic", label: "Graphic", type: "text" },
        { id: "computer7", name: "type", label: "Type", type: "text" },
        { id: "computer8", name: "macAddress", label: "MAC Address", type: "text" },
        { id: "computer9", name: "screenSize", label: "Screen Size", type: "text" }
    ],

    monitor: [
        { id: "monitor1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "monitor2", name: "screenSize", label: "Screen Size", type: "text" },
        { id: "monitor3", name: "resolution", label: "Resolution", type: "text" },
        { id: "monitor4", name: "port", label: "Ports", type: "text" }
    ],

    printer: [
        { id: "printer1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "printer2", name: "printTechnology", label: "Print Technology", type: "text" },
        { id: "printer3", name: "printerType", label: "Printer Type", type: "text" },
        { id: "printer4", name: "colorType", label: "Color Type", type: "text" },
        { id: "printer5", name: "connectivity", label: "Connectivity", type: "text" },
        { id: "printer6", name: "inkModel", label: "Ink / Toner Model", type: "text" },
        { id: "printer7", name: "pageCount", label: "Page Count", type: "number" }
    ],

    ups: [
        { id: "ups1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "ups2", name: "capacityVA", label: "Capacity (VA)", type: "number" },
        { id: "ups3", name: "capacityWatt", label: "Capacity (Watt)", type: "number" },
        { id: "ups4", name: "batteryCount", label: "Battery Count", type: "number" },
        { id: "ups5", name: "batteryCapacity", label: "Battery Capacity", type: "text" },
        { id: "ups6", name: "backTime", label: "Backup Time (Minutes)", type: "number" }
    ],

    mobiledevice: [
        { id: "mobiledevice1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "mobiledevice2", name: "deviceType", label: "Device Type", type: "text" },
        { id: "mobiledevice3", name: "operationSystem", label: "Operating System", type: "text" },
        { id: "mobiledevice4", name: "ram", label: "RAM", type: "text" },
        { id: "mobiledevice5", name: "storageCapacity", label: "Storage Capacity", type: "text" },
        { id: "mobiledevice6", name: "imei", label: "IMEI", type: "text" }
    ],

    networkdevice: [
        { id: "networkdevice1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "networkdevice2", name: "managementType", label: "Management Type", type: "text" },
        { id: "networkdevice3", name: "portCount", label: "Port Count", type: "number" },
        { id: "networkdevice4", name: "portSpeed", label: "Port Speed", type: "text" },
        { id: "networkdevice5", name: "macAddress", label: "MAC Address", type: "text" },
        { id: "networkdevice6", name: "firmwareVersion", label: "Firmware Version", type: "text" },
        { id: "networkdevice7", name: "deviceType", label: "Device Type", type: "text" }
    ],

    cctv: [
        { id: "cctv1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "cctv2", name: "resolution", label: "Resolution", type: "text" },
        { id: "cctv3", name: "type", label: "Camera Type", type: "text" },
        { id: "cctv4", name: "indoorOutdoor", label: "Indoor / Outdoor", type: "text" },
        { id: "cctv5", name: "connectivity", label: "Connectivity", type: "text" },
        { id: "cctv6", name: "macAddress", label: "MAC Address", type: "text" }
    ],

    nvrdvr: [
        { id: "nvrdvr1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "nvrdvr2", name: "channelCapacity", label: "Channel", type: "number" },
        { id: "nvrdvr3", name: "hddCapacity", label: "Storage Capacity", type: "text" },
        { id: "nvrdvr4", name: "hddCount", label: "Storage Count", type: "number" },
        { id: "nvrdvr5", name: "netWorkPort", label: "Ports", type: "number" },
        { id: "nvrdvr6", name: "brand", label: "Brand", type: "text" }
    ],

    pabx: [
        { id: "pabx1", name: "assetId", label: "Asset ID", type: "text" },
        { id: "pabx5", name: "extNumber", label: "Extension Number", type: "text" }
    ],

    tv: [
        { id: "tv1", name: "screenSize", label: "Screen Size", type: "number" },
        { id: "tv2", name: "resolution", label: "Resolution", type: "text" },
        { id: "tv3", name: "hdmiPorts", label: "HDMI Ports", type: "number" },
        { id: "tv4", name: "usbPorts", label: "USB Ports", type: "number" },
        { id: "tv5", name: "wifiSupported", label: "Wi-Fi Supported", type: "checkbox" },
        { id: "tv6", name: "powerConsumption", label: "Power Consumption (Watt)", type: "number" }
    ],

    storagedevice: [
        { id: "storageDevice1", name: "storageCapacity", label: "Storage Capacity", type: "number" },
        { id: "storageDevice2", name: "storageType", label: "Storage Type", type: "text" },
        { id: "storageDevice3", name: "driveHealth", label: "Drive Health", type: "text" },
        { id: "storageDevice4", name: "interfaceType", label: "Interface Type", type: "text" }
    ],

    computerparts: [
        { id: "computerParts1", name: "partType", label: "Part Type", type: "text" },
        { id: "computerParts2", name: "capacity", label: "Capacity", type: "text" },
        { id: "computerParts3", name: "installedStatus", label: "Installation Status", type: "text" }
    ],

    accessory: [
        { id: "accessory1", name: "accessoryType", label: "Accessory Type", type: "text" },
        { id: "accessory2", name: "connectionType", label: "Connection Type", type: "text" },
        { id: "accessory3", name: "WiredWireless", label: "Wired / Wireless", type: "checkbox" },
        { id: "accessory4", name: "compatibaleDevice", label: "Compatible Device", type: "text" }
    ],

    ittools: [
        { id: "itTools2", name : "name"   , label: "Name", type : "text"},
        { id: "itTools1", name: "toolType", label: "Tool Type", type: "text" },       
        { id: "itTools6", name : "model"   , label : "Model", type : "text"},
        { id: "itTools3", name: "condition", label: "Condition", type: "text" },
        { id: "itTools4", name: "quantity", label: "Quantity", type: "number" }
    ],

    cable: [
        { id: "cable1", name: "cableType", label: "Cable Type", type: "text" },
        { id: "cable2", name: "cableCategory", label: "Cable Category", type: "text" },
        { id: "cable3", name: "length", label: "Length", type: "text" },
        { id: "cable4", name: "lengthUnit", label: "Length Unit", type: "text" },
        { id: "cable5", name: "connectorType", label: "Connector Type", type: "text" },
        { id: "cable6", name: "shielded", label: "Shielded", type: "checkbox" },
        { id: "cable7", name: "color", label: "Color", type: "text" },
        { id: "cable8", name: "quantity", label: "Quantity", type: "number" }
    ]
};

const userFields = {
    user: [
        
        { id: "user1", name: "name", label: "Name", type: "text" },
        { id: "user3", name: "username", label: "Username", type: "text" },
        { id: "user2", name: "password", label : "Password" ,type : "text"},
        { id: "user4", name: "role.name", label: "Role", type: "text" },
        
    ]
};

const activityLogFields = [
    { id: "activity1", name: "name", label: "User", type: "text" },
    { id: "activity3", name: "action", label: "Action", type: "text" },
    { id: "activity4", name: "actionDate", label: "Action Date", type: "datetime-local" },
    { id: "activity5", name: "remarks", label: "Remarks", type: "text" }
];

const assignmentFields = [
    { id: "assignment1", name: "item.name", label: "Item", type: "text" },
    { id: "assignment2", name: "users.name", label: "CreateUser", type: "text" },
    { id: "assignment3", name: "quantity", label: "Quantity", type: "number" },
    { id: "assignment4", name: "fromdepartment.name", label: "From Department", type: "text" },
    { id: "assignment5", name: "toDepartment.name", label: "To Department", type: "text" },
    { id: "assignment6", name: "date", label: "Assignment Date", type: "date" },
    { id: "assignment7", name: "transferUser", label: "Current User", type: "text" },
    { id: "assignment8", name: "receiveUser", label: "Receive User", type: "text" },
    { id: "assignment9", name: "remarks", label: "Remarks", type: "text" }
];
const departmentFields = [
    {id : "dept1", name : "id", label : "Id" ,type : "text"},
    {id : "dept2", name : "name", label : "Name", type: "text"},
    {id : "dept3", name : "location", label : "Location" , type : "text"}
]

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
    if (pagename === "department" || pagename === "departmenttable"){
        return departmentFields;
    }

    return [
        ...(categoryFields[pagename] || [])
    ];
};