
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../Hooks/useAuth";
import { itemStatus } from "../../Services/ItemStatusService/itemStatusService";
import "../../css/report.css";

export default function Report() {
    const { token } = useAuth();
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [loading, setLoading] = useState(true);

    const categories = ["COMPUTER", "MOBILE_DEVICE", "MONITOR", "NETWORK_DEVICE", "NVRDVR", "PABX", "PRINTER", "SERVER", "TV", "UPS", "CCTV"];

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await itemStatus();
                setData(response);
            } catch (error) {
                console.error("Report Error:", error);
            } finally {
                setLoading(false);
            }
        };
        if (token) fetchData();
    }, [token]);

    const getCount = (value) => data.filter(item => item[1]?.toLowerCase() === value.toLowerCase()).reduce((sum, item) => sum + Number(item[2] || 0), 0);

    const getCategoryCount = (name) => data.filter(item => item[0] === name).reduce((sum, item) => sum + Number(item[2] || 0), 0);

    const total = data.reduce((sum, item) => sum + Number(item[2] || 0), 0);
    const available = getCount("Available");
    const assigned = getCount("Assigned");
    const repair = getCount("Repair");
    const damaged = getCount("Damage");

    const summary = [
        { label: "Total Assets", count: total, icon: "📦" },
        { label: "Available", count: available, icon: "✓" },
        { label: "Assigned", count: assigned, icon: "↗" },
        { label: "Repair", count: repair, icon: "🔧" },
        { label: "Damage", count: damaged, icon: "!" }
    ];

    const filteredData = useMemo(() => data.filter(item => {
        const matchSearch = item[0].toLowerCase().includes(search.toLowerCase()) || item[1].toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === "All" || item[0] === category;
        const matchStatus = status === "All" || item[1].toLowerCase() === status.toLowerCase();
        return matchSearch && matchCategory && matchStatus;
    }), [data, search, category, status]);

    if (loading) return <h3>Loading Report...</h3>;

    return (
        <div className="report-page">
            <div className="report-header">
                <div><h2>Stock Reports</h2><p>Inventory overview and stock status</p></div>
                <button onClick={() => window.print()}>🖨 Print Report</button>
            </div>

            <div className="report-summary">
                {summary.map(item => (
                    <div className="report-card" key={item.label}>
                        <div><h4>{item.label}</h4><h2>{item.count}</h2></div>
                        <div className="report-icon">{item.icon}</div>
                    </div>
                ))}
            </div>

            <div className="report-section">
                <h3>Stock Status Summary</h3>
                {[{ name: "Available", count: available }, { name: "Assigned", count: assigned }, { name: "Repair", count: repair }, { name: "Damage", count: damaged }].map(item => (
                    <div className="status-row" key={item.name}>
                        <span>{item.name}</span>
                        <div className="status-progress"><div className="status-progress-fill" style={{ width: `${total ? item.count / total * 100 : 0}%` }} /></div>
                        <strong>{item.count}</strong>
                        <small>{total ? (item.count / total * 100).toFixed(1) : 0}%</small>
                    </div>
                ))}
            </div>

            <div className="report-section">
                <h3>Category Summary</h3>
                <div className="report-summary">
                    {categories.map(item => (
                        <div className="report-card" key={item}>
                            <h4>{item.replaceAll("_", " ")}</h4>
                            <h2>{getCategoryCount(item)}</h2>
                        </div>
                    ))}
                </div>
            </div>

            <div className="report-section">
                <h3>Stock Status Details</h3>
                <div className="report-filters">
                    <input placeholder="Search category or status..." value={search} onChange={e => setSearch(e.target.value)} />
                    <select value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="All">All Categories</option>
                        {categories.map(item => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}
                    </select>
                    <select value={status} onChange={e => setStatus(e.target.value)}>
                        {["All", "Available", "Assigned", "Repair", "Damage"].map(item => <option key={item} value={item}>{item}</option>)}
                    </select>
                </div>
                <div className="report-table-wrapper">
                    <table className="report-table">
                        <thead><tr><th>No.</th><th>Category</th><th>Status</th><th>Total</th></tr></thead>
                        <tbody>
                            {filteredData.length ? filteredData.map((item, index) => (
                                <tr key={`${item[0]}-${item[1]}`}>
                                    <td>{index + 1}</td><td>{item[0].replaceAll("_", " ")}</td><td>{item[1]}</td><td>{item[2]}</td>
                                </tr>
                            )) : <tr><td colSpan="4">No Records Found</td></tr>}
                        </tbody>
                    </table>
                </div>
                <p className="report-record-count">Showing {filteredData.length} records</p>
            </div>
        </div>
    );
}
