
import { useEffect, useState } from "react";
import { useAuth } from "../../../Hooks/useAuth";
import "../../../CSS/pagehead.css";
import { itemStatus } from "../../../Services/ItemStatusService/itemStatusService";
import { useApp } from "../../../App";

export default function Pagehead({ pagename }) {
    const { token } = useAuth();
    const { mode } = useApp();

    const [pageHeadData, setPageHeadData] = useState([]);

    useEffect(() => {
        const getItemStatus = async () => {
            const response = await itemStatus(token);

            setPageHeadData(
                response.filter(
                    item => item[0] === pagename.toUpperCase()
                )
            );
        };

        getItemStatus();
    }, [pagename, mode, token]);

    // Status data
    const statusConfig = [
        {
            label: "Total Items",
            status: null,
            icon: "📦"
        },
        {
            label: "Available",
            status: "Available",
            icon: "✓"
        },
        {
            label: "Assigned",
            status: "Assigned",
            icon: "↗"
        },
        {
            label: "Repair",
            status: "Repair",
            icon: "🔧"
        },
        {
            label: "Damage",
            status: "Damage",
            icon: "!"
        }
    ];

    // Get status count
    const getCount = (status) => {
        return pageHeadData.find(
            item => item[1] === status
        )?.[2] ?? 0;
    };

    // Calculate total
    const total =
        getCount("Available") +
        getCount("Assigned") +
        getCount("Repair") +
        getCount("Damage");

    return (
        <div className="pageboder">

            <div className="pagehead">
                <h1>{pagename}</h1>
            </div>

            <div className="stats">

                {statusConfig.map((item, index) => {

                    const count = item.status === null
                        ? total
                        : getCount(item.status);

                    return (
                        <div className="stat" key={index}>
                            <div>
                                <small>{item.label}</small>
                                <strong>{count}</strong>
                            </div>

                            <div className="icon">
                                {item.icon}
                            </div>
                        </div>
                    );
                })}

            </div>
        </div>
    );
}
