
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../Hooks/useAuth";

const API_URL = import.meta.env.VITE_API_URL;

export default function UserActivity() {
    const { token } = useAuth();

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [action, setAction] = useState("All");
    const [date, setDate] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `${API_URL}/activity/user`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: "application/json"
                        }
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to load user activities"
                    );
                }

                // Supports both List and Page response
                setActivities(result.content ?? result);

            } catch (error) {
                console.error("User Activity Error:", error);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchActivities();

    }, [token]);

    const filteredActivities = useMemo(() => {
        return activities.filter(item => {
            const username =
                item.username ?? item.user?.username ?? "";

            const matchSearch = username
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchAction =
                action === "All" ||
                item.action?.toUpperCase() === action.toUpperCase();

            const activityDate = item.createDate
                ? new Date(item.createDate).toLocaleDateString("en-CA")
                : "";

            const matchDate =
                !date || activityDate === date;

            return matchSearch && matchAction && matchDate;
        });
    }, [activities, search, action, date]);

    const getActionClass = (value) => {
        switch (value?.toUpperCase()) {
            case "LOGIN":
                return "activity-login";

            case "CREATE":
                return "activity-create";

            case "UPDATE":
                return "activity-update";

            case "DELETE":
                return "activity-delete";

            default:
                return "activity-default";
        }
    };

    if (loading) return <h3>Loading User Activities...</h3>;

    return (
        <div className="user-activity-page">

            <div className="activity-header">
                <div>
                    <h2>User Activity</h2>
                    <p>Monitor user actions and system activities</p>
                </div>

                <button onClick={() => window.print()}>
                    Print Report
                </button>
            </div>

            <div className="activity-summary">
                <div className="activity-card">
                    <h4>Total Activities</h4>
                    <h2>{activities.length}</h2>
                </div>

                <div className="activity-card">
                    <h4>Login</h4>
                    <h2>
                        {activities.filter(
                            item => item.action?.toUpperCase() === "LOGIN"
                        ).length}
                    </h2>
                </div>

                <div className="activity-card">
                    <h4>Create</h4>
                    <h2>
                        {activities.filter(
                            item => item.action?.toUpperCase() === "CREATE"
                        ).length}
                    </h2>
                </div>

                <div className="activity-card">
                    <h4>Update</h4>
                    <h2>
                        {activities.filter(
                            item => item.action?.toUpperCase() === "UPDATE"
                        ).length}
                    </h2>
                </div>

            </div>

            <div className="activity-section">

                <h3>Activity History</h3>

                <div className="activity-filters">

                    <input
                        type="text"
                        placeholder="Search username..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={action}
                        onChange={e => setAction(e.target.value)}
                    >
                        {[
                            "All",
                            "LOGIN",
                            "CREATE",
                            "UPDATE",
                            "DELETE"
                        ].map(value => (
                            <option key={value} value={value}>
                                {value}
                            </option>
                        ))}
                    </select>

                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                    />

                    <button
                        onClick={() => {
                            setSearch("");
                            setAction("All");
                            setDate("");
                        }}
                    >
                        Clear
                    </button>

                </div>

                <div className="activity-table-wrapper">
                    <table className="activity-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Action</th>
                                <th>Description</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredActivities.map((item, index) => (
                                <tr key={item.id ?? index}>
                                    <td>{item.id ?? "-"}</td>

                                    <td>
                                        {item.username ??
                                            item.user?.username ?? "-"}
                                    </td>

                                    <td>
                                        <span className={getActionClass(item.action)}>
                                            {item.action ?? "-"}
                                        </span>
                                    </td>

                                    <td>{item.description ?? "-"}</td>

                                    <td>
                                        {item.createDate
                                            ? new Date(item.createDate).toLocaleString()
                                            : "-"}
                                    </td>
                                </tr>
                            ))}

                            {filteredActivities.length === 0 && (
                                <tr>
                                    <td colSpan="5">
                                        No activity records found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <p>
                    Showing {filteredActivities.length} of {activities.length} records
                </p>

            </div>
        </div>
    );
}
