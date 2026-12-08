
const productConfig = {
    items: {
        endpoint: "/products/items",
        fields: (row) => ({
            type: ""
        })
    },

    server: {
        endpoint: "/products/server",
        fields: (row) => ({
            assetId: row.assetId,
            serverType: row.serverType,
            cpu: row.cpu,
            cpuCount: Number(row.cpuCount),
            ram: row.ram,
            storageCapacity: row.storageCapacity,
            raidType: row.raidType,
            operatingSystem: row.operatingSystem,
            ipAddress: row.ipAddress,
            hostName: row.hostName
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
            screenSize: Number(row.screenSize)
        })
    },

    printer: {
        endpoint: "/products/printer",
        fields: (row) => ({
            assetId: row.assetId,
            printTechnology: row.printTechnology,
            printerType: row.printerType,
            colorType: row.colorType,
            connectivity: row.connectivity,
            inkModel: row.inkModel,
            pageCount: Number(row.pageCount)
        })
    },

    monitor: {
        endpoint: "/products/monitor",
        fields: (row) => ({
            assetId: row.assetId,
            screenSize: Number(row.screenSize),
            resolution: row.resolution,
            port: row.port
        })
    },

    ups: {
        endpoint: "/products/ups",
        fields: (row) => ({
            assetId: row.assetId,
            capacityVA: Number(row.capacityVA),
            capacityWatt: Number(row.capacityWatt),
            batteryCount: Number(row.batteryCount),
            batteryCapacity: row.batteryCapacity,
            backTime: Number(row.backTime)
        })
    },

    cctv: {
        endpoint: "/products/cctv",
        fields: (row) => ({
            assetId: row.assetId,
            resolution: row.resolution,
            type: row.type,
            indoorOutdoor: row.indoorOutdoor,
            connectivity: row.connectivity,
            macAddress: row.macAddress
        })
    },

    tv: {
        endpoint: "/products/tv",
        fields: (row) => ({
            assetId: row.assetId,
            screenSize: Number(row.screenSize),
            resolution: row.resolution,
            hdmiPorts: Number(row.hdmiPorts),
            usbPorts: Number(row.usbPorts),
            wifiSupported: Boolean(row.wifiSupported),
            powerConsumption: Number(row.powerConsumption)
        })
    },

    storagedevice: {
        endpoint: "/products/storagedevice",
        fields: (row) => ({
            storageCapacity: Number(row.storageCapacity),
            storageType: row.storageType,
            driveHealth: row.driveHealth,
            interfaceType: row.interfaceType
        })
    },

    computerparts: {
        endpoint: "/products/computerparts",
        fields: (row) => ({
            partType: row.partType,
            capacity: row.capacity,
            installedStatus: row.installedStatus
        })
    },
    accessory : {
        endpoint : "/products/accessory",
        fields : (row) => ({
            accessoryType : row.accessoryType,
            connectionType: row.connectionType,
            WiredWireless : Boolean(row.WiredWireless),
            compatibaleDevice : row.compatibaleDevice
        })
    },
    pabx : {
        endpoint : "/products/pabx",
        fields : (row) => ({
            assetId : row.assetId,
            extNumber : row.extNumber
        })
    },
    nvrdvr : {
        endpoint : "/products/nvrdvr",
        fields : (row) => ({
            assetId : row.assetId,
            channelCapacity : Number(row.channelCapacity),
            hddCapacity : row.hddCapacity,
            hddCount : Number(row.hddCount),
            netWorkPort: Number(row.netWorkPort),
            brand : row.brand
        })
    },
    networkdevice : {
        endpoint : "/products/networkdevice",
        fields : (row) => ({
            assetId : row.assetId,
            managementType : row.managementType,
            portCount : row.portCount,
            portSpeed : row.portSpeed,
            macAddress : row.macAddress,
            firmwareVersion : row.firmwareVersion,
            deviceType : row.deviceType
        })
    },
    mobiledevice : {
        endpoint : "/products/mobiledevice",
        fields : (row) => ({
            assetId : row.assetId,
            deviceType : row.deviceType,
            operationSystem : row.operationSystem,
            storageCapacity : row.storageCapacity,
            ram : row.ram,
            imei : row.imei
        })
    },
    ittools : {
        endpoint : "/products/ittools",
        fields : (row) => ({
            name : row.name,
            toolType : row.toolType,
            model : row.model,
            condition : row.condition,
            Quantity : Number(row.quantity)
        })
    },
    cable : {
        endpoint : "/products/cable",
        fields : (row) => ({
            cableType : row.cableType,
            cableCategory : row.cableCategory,
            length : row.length,
            lengthUnit : row.lengthUnit,
            connectorType : row.connectorType,
            shielded : Boolean(row.shielded),
            color : row.color,
            quantity : Number(row.quantity)

        })
    }


};

export default productConfig;
