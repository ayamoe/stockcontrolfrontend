import { Form, useNavigate } from "react-router-dom";
import "../../../CSS/table.css";
import "../../../css/Layout.css";
import { useAuth } from "../../../Hooks/useAuth";

const getValue = (object, path) => {
    if (!object || !path) return "";

    return path.split(".").reduce(
        (value, key) => value?.[key],
        object
    );
};

export default function Table({
    data = [],
    pagename,
    fields = [],
    assignItem,
    onEdit
}) {
    const navigate = useNavigate();
    const {currentUser}= useAuth();

    const isDirectItem =
        pagename === "ittools" || pagename === "cable";

    // Prevent undefined or invalid data
    const safeData = Array.isArray(data)
        ? data.filter(item => item != null)
        : [];

    // Get correct ID according to data structure
    const getItemId = (item) => {
        return isDirectItem
            ? item?.id
            : item?.item?.id;
    };

    // Get correct name
    const getItemName = (item) => {
        return isDirectItem
            ? item?.name
            : item?.item?.name;
    };

    // Get correct status
    const getItemStatus = (item) => {
        return isDirectItem
            ? item?.status
            : item?.item?.status;
    };
    const hasPermission = (permission) => {
    return currentUser?.permissions?.includes(permission) ?? false;
};

    return (
        <div className="page-card table-card">

            <div className="card-head">
                <h3>{pagename} Inventory</h3>

                <div className="toolbar">
                    <input
                        className="search"
                        type="text"
                        placeholder="Search..."
                    />

                    <select className="filter">
                        <option>All Status</option>
                        <option>Available</option>
                        <option>Assigned</option>
                        <option>Repair</option>
                        <option>Retired</option>
                    </select>
                </div>
            </div>

            <div className="table-scroll">

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>

                            {!isDirectItem && <th>Name</th>}

                            {fields.map((field, index) => (
                                <th key={field?.name ?? index}>
                                    {field?.label}
                                </th>
                            ))}

                            {!isDirectItem && <th>Status</th>}

                            <th>Details</th>
                        </tr>
                    </thead>

                    <tbody>

                        {safeData.length > 0 ? (

                            safeData.map((item, index) => (

                                <tr key={getItemId(item) ?? index}>

                                    <td>
                                        {getItemId(item) ?? ""}
                                    </td>

                                    {!isDirectItem && (
                                        <td>
                                            {getItemName(item) ?? ""}
                                        </td>
                                    )}

                                    {fields.map((field, fieldIndex) => (

                                        <td key={field?.name ?? fieldIndex}>

                                            {field?.type === "checkbox"
                                                ? (
                                                    getValue(item, field.name) == null
                                                        ? ""
                                                        : getValue(item, field.name)
                                                            ? "True"
                                                            : "False"
                                                )
                                                : (
                                                    getValue(item, field.name) ?? ""
                                                )
                                            }

                                        </td>

                                    ))}

                                    {!isDirectItem && (
                                        <td>
                                            {getItemStatus(item) ?? ""}
                                        </td>
                                    )}

                                    <td>
                                        {hasPermission("PRODUCT_UPDATE") && (
                                            <button
                                                className="icon-btn"
                                                onClick={() => onEdit(item)}
                                            >
                                                ✎
                                            </button>
                                        )}

                                        <button
                                            className="icon-btn"
                                            onClick={() =>
                                                navigate("/details", {
                                                    state: {
                                                        asset: item,
                                                        assign : assignItem,
                                                    }
                                                })
                                            }
                                        >
                                            Details
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td
                                    colSpan={
                                        2 +
                                        fields.length +
                                        (isDirectItem ? 0 : 2)
                                    }
                                    style={{ textAlign: "center" }}
                                >
                                    No Data Available
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>
        </div>
    );
}