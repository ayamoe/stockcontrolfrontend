import { useEffect, useState } from "react";
import "../../css/AssetMaintenance.css";
import { useAuth } from "../../Hooks/useAuth";

const API_URL = import.meta.env.VITE_API_URL;

const maintenanceTypes = [
    "DEEP_CLEANING",
    "REPAIR",
    "PRINTER_INK_REFILLED",
    "MAINTENANCE"
];

export default function AssetMaintenance({ itemId }) {
    const { token, currentUser } = useAuth();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        maintenanceType: "DEEP_CLEANING",
        description: "",
        maintenanceDate: new Date().toLocaleDateString("en-CA"),
        performedBy: currentUser?.username ?? "",
        remarks: ""
    });

    const fetchHistory = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                `${API_URL}/maintenance/${itemId}?page=0&size=50&sort=maintenanceDate,desc`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to load maintenance history");
            }

            const result = await response.json();
            setHistory(result.content ?? []);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token && itemId) {
            fetchHistory();
        }
    }, [token, itemId]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_URL}/maintenance/${itemId}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to save maintenance");
            }

            setForm({
                maintenanceType: "DEEP_CLEANING",
                description: "",
                maintenanceDate: new Date().toLocaleDateString("en-CA"),
                performedBy: currentUser?.username ?? "",
                remarks: ""
            });

            await fetchHistory();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="maintenance-page">

            <h3>Asset Maintenance</h3>

            <form onSubmit={handleSubmit} className="maintenance-form">

                <label>Maintenance Type</label>
                <select
                    name="maintenanceType"
                    value={form.maintenanceType}
                    onChange={handleChange}
                >
                    {maintenanceTypes.map(type => (
                        <option key={type} value={type}>
                            {type.replaceAll("_", " ")}
                        </option>
                    ))}
                </select>

                <label>Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Enter maintenance details"
                    required
                />

                <label>Maintenance Date</label>
                <input
                    type="date"
                    name="maintenanceDate"
                    value={form.maintenanceDate}
                    onChange={handleChange}
                    required
                />

                <label>Performed By</label>
                <input
                    type="text"
                    name="performedBy"
                    value={form.performedBy}
                    onChange={handleChange}
                    required
                />

                <label>Remarks</label>
                <textarea
                    name="remarks"
                    value={form.remarks}
                    onChange={handleChange}
                />

                <button type="submit">
                    Save Maintenance
                </button>

            </form>

            <div className="maintenance-history">

                <h3>Maintenance History</h3>

                {loading ? (
                    <p>Loading...</p>
                ) : history.length > 0 ? (
                    history.map(item => (
                        <div className="maintenance-record" key={item.id}>
                            <div>
                                <strong>
                                    {item.maintenanceType.replaceAll("_", " ")}
                                </strong>
                                <span>{item.maintenanceDate}</span>
                            </div>

                            <p>{item.description}</p>

                            <small>
                                Performed By: {item.performedBy}
                            </small>

                            {item.remarks && (
                                <p>Remarks: {item.remarks}</p>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No maintenance history found.</p>
                )}

            </div>
        </div>
    );
}