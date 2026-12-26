
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../Hooks/useAuth";
import "../../css/report.css"

export default function Report() {
    const { token } = useAuth();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");

    const categories = [
        "All",
        "computer",
        "printer",
        "monitor",
        "cctv",
        "ups",
        "accessories"
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                // Change endpoint according to your backend API
                const endpoints = [
                    "computer",
                    "printer",
                    "monitor",
                    "cctv",
                    "ups",
                    "accessories"
                ];

                const responses = await Promise.all(
                    endpoints.map(endpoint =>
                        getProducts(
                            token,
                            { page: 0, size: 1000 },
                            endpoint
                        )
                    )
                );

                const allProducts = responses.flatMap(
                    (response, index) => {
                        const data = response.content ?? response;

                        return data.map(item => ({
                            ...item,
                            category: endpoints[index]
                        }));
                    }
                );

                setProducts(allProducts);

            } catch (error) {
                console.error("Report Error:", error);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchProducts();

    }, [token]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const item = product.item ?? product;

            const matchSearch =
                (item.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
                (item.sn ?? "").toLowerCase().includes(search.toLowerCase()) ||
                (product.assetId ?? "").toLowerCase().includes(search.toLowerCase());

            const matchCategory =
                category === "All" ||
                product.category === category;

            const matchStatus =
                status === "All" ||
                item.status?.toLowerCase() === status.toLowerCase();

            return matchSearch && matchCategory && matchStatus;
        });
    }, [products, search, category, status]);

    const total = products.length;

    const getStatusCount = (value) =>
        products.filter(product =>
            (product.item?.status ?? product.status)?.toLowerCase() ===
            value.toLowerCase()
        ).length;

    const available = getStatusCount("Available");
    const assigned = getStatusCount("Assigned");
    const repair = getStatusCount("Repair");
    const damaged = getStatusCount("Damage");

    if (loading) return <h3>Loading Report...</h3>;

    return (
        <div className="report-page">

            <div className="report-header">
                <div>
                    <h2>Stock Reports</h2>
                    <p>Inventory overview and stock status</p>
                </div>

                <button onClick={() => window.print()}>
                    Print Report
                </button>
            </div>

            <div className="report-summary">

                <div className="report-card">
                    <h4>Total Assets</h4>
                    <h2>{total}</h2>
                </div>

                <div className="report-card">
                    <h4>Available</h4>
                    <h2>{available}</h2>
                </div>

                <div className="report-card">
                    <h4>Assigned</h4>
                    <h2>{assigned}</h2>
                </div>

                <div className="report-card">
                    <h4>Repair</h4>
                    <h2>{repair}</h2>
                </div>

                <div className="report-card">
                    <h4>Damaged</h4>
                    <h2>{damaged}</h2>
                </div>

            </div>

            <div className="report-section">
                <h3>Stock Status Summary</h3>

                {[
                    { name: "Available", count: available },
                    { name: "Assigned", count: assigned },
                    { name: "Repair", count: repair },
                    { name: "Damage", count: damaged }
                ].map(item => (
                    <div className="status-row" key={item.name}>
                        <span>{item.name}</span>

                        <div className="status-progress">
                            <div
                                className="status-progress-fill"
                                style={{
                                    width: `${total ? item.count / total * 100 : 0}%`
                                }}
                            />
                        </div>

                        <strong>{item.count}</strong>
                    </div>
                ))}
            </div>

            <div className="report-section">
                <h3>Inventory Details</h3>

                <div className="report-filters">

                    <input
                        type="text"
                        placeholder="Search name, SN, Asset ID..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        {categories.map(item => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                    >
                        {["All", "Available", "Assigned", "Repair", "Damage"].map(item => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                </div>

                <div className="report-table-wrapper">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Asset ID</th>
                                <th>Name</th>
                                <th>Serial Number</th>
                                <th>Category</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((product, index) => {
                                const item = product.item ?? product;

                                return (
                                    <tr key={product.id ?? index}>
                                        <td>{product.assetId ?? "-"}</td>
                                        <td>{item.name ?? "-"}</td>
                                        <td>{item.sn ?? "-"}</td>
                                        <td>{product.category}</td>
                                        <td>{item.status ?? "-"}</td>
                                    </tr>
                                );
                            })}

                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan="5">No records found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p>Showing {filteredProducts.length} of {total} assets</p>

            </div>
        </div>
    );
}
