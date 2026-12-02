
const common = (name, model, sn, remarks) => ({
    name,
    model,
    sn,
    condition: "Good",
    status: "Available",
    warrantyExpiry: "2027-12-31",
    remarks,
    createDate: "2026-10-01T09:00"
});

export const manualData = {
    computer: [
        {
            id: 1,
            item: common("Dell OptiPlex", "7090", "PC-001", "Office Desktop"),
            hostName: "OFFICE-PC01",
            ram: "16GB",
            cpu: "Core i7",
            ssd: "512GB",
            graphic: "Intel UHD",
            type: "Desktop",
            macAddress: "00:1A:2B:3C:4D:5E",
            screenSize: "24 inch"
        }
    ],

    cctv: [
        {
            id: 1,
            item: common("Hikvision Camera", "DS-2CD1023G0", "CCTV-001", "Main Entrance"),
            assetId: "AST-CCTV-001",
            resolution: "2MP",
            type: "IP Camera",
            indoorOutdoor: "Outdoor",
            connectivity: "PoE",
            macAddress: "00:1B:44:11:3A:B7"
        }
    ],

    monitor: [
        {
            id: 1,
            item: common("Dell Monitor", "P2422H", "MON-001", "Office Monitor"),
            assetId: "AST-MON-001",
            screenSize: "24 inch",
            resolution: "1920x1080",
            ports: "HDMI, DisplayPort, VGA"
        }
    ],

    printer: [
        {
            id: 1,
            item: common("Canon Printer", "iR 3235", "PR-001", "Office Printer"),
            assetId: "AST-PR-001",
            printTechnology: "Laser",
            printerType: "Multifunction",
            colorType: "Monochrome",
            connectivity: "Network",
            inkModel: "NPG-25",
            pageCount: 25000
        }
    ],

    ups: [
        {
            id: 1,
            item: common("APC UPS", "Smart-UPS 1500", "UPS-001", "Server Room"),
            assetId: "AST-UPS-001",
            capacityVA: 1500,
            capacityWatt: 1000,
            batteryCount: 2,
            batteryCapacity: "12V 9Ah",
            backupTime: 30
        }
    ],

    tv: [
        {
            id: 1,
            item: common("Samsung Smart TV", "UA55", "TV-001", "Meeting Room TV"),
            screenSize: "55 inch",
            resolution: "4K UHD",
            hdmiPorts: 3,
            usbPorts: 2,
            wifiSupported: true,
            powerConsumption: 150
        }
    ],

    storageDevice: [
        {
            id: 1,
            item: common("Seagate External HDD", "Expansion", "ST-001", "Backup Storage"),
            storageCapacity: "2TB",
            storageType: "External HDD",
            driveHealth: "Healthy",
            interfaceType: "USB 3.0"
        }
    ],

    computerParts: [
        {
            id: 1,
            item: common("Kingston RAM", "DDR4", "PART-001", "Computer Upgrade"),
            partType: "RAM",
            capacity: "16GB",
            installationStatus: "Installed"
        }
    ],

    accessories: [
        {
            id: 1,
            item: common("Logitech Mouse", "M185", "ACC-001", "Staff Accessory"),
            accessoryType: "Mouse",
            connectionType: "USB Receiver",
            wiredWireless: "Wireless",
            compatibleDevice: "Desktop / Laptop"
        }
    ],

    networkDevice: [
        {
            id: 1,
            item: common("TP-Link Switch", "TL-SG1024", "NET-001", "Network Distribution"),
            assetId: "AST-NET-001",
            managementType: "Unmanaged",
            portCount: 24,
            portSpeed: "1Gbps",
            macAddress: "00:1C:BF:12:34:56",
            firmwareVersion: "1.0.0",
            deviceType: "Network Switch"
        }
    ],

    mobileDevice: [
        {
            id: 1,
            item: common("Samsung Galaxy", "A54", "MOB-001", "Staff Mobile Device"),
            assetId: "AST-MOB-001",
            deviceType: "Smartphone",
            operatingSystem: "Android 14",
            ram: "8GB",
            storageCapacity: "128GB",
            imei: "356789012345678"
        }
    ],

    server: [
        {
            id: 1,
            item: common("Dell PowerEdge", "R740", "SRV-001", "Main Application Server"),
            assetId: "AST-SRV-001",
            serverType: "Rack Server",
            cpu: "Intel Xeon Silver",
            cpuCount: 2,
            ram: "64GB",
            storageCapacity: "4TB",
            raidType: "RAID 5",
            operatingSystem: "Windows Server 2022",
            ipAddress: "192.168.1.10",
            hostName: "MAIN-SERVER"
        }
    ],

    itTools: [
        {
            id: 1,
            item: common("Network Crimping Tool", "HT-2008R", "TOOL-001", "IT Department"),
            toolType: "Crimping Tool",
            model: "HT-2008R",
            condition: "Good",
            quantity: 5
        }
    ],

    cable: [
        {
            id: 1,
            item: common("CAT6 Ethernet Cable", "CAT6 UTP", "CBL-001", "Network Installation"),
            cableType: "Ethernet",
            cableCategory: "CAT6",
            length: 100,
            lengthUnit: "Meter",
            connectorType: "RJ45",
            shielded: false,
            color: "Blue",
            quantity: 10
        }
    ]
};
