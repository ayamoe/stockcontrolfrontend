
import "../../../css/DetailForm.css";
import { useLocation, useNavigate } from "react-router-dom";
import AddItemButton from "../Button/AddItemButton";

export default function AssetDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const asset = location.state?.asset;
    const assign = location.state?.assign;

    if (!asset) {
        return <h3>Asset Not Found</h3>;
    }

    const renderValue = (value) => {
        if (value === null || value === undefined) {
            return "-";
        }

        if (Array.isArray(value)) {
            return value.map((item, index) => (
                <span key={index}>
                    {typeof item === "object"
                        ? item?.name || JSON.stringify(item)
                        : String(item)}
                    {index < value.length - 1 ? " / " : ""}
                </span>
            ));
        }

        if (typeof value === "object") {
            return (
                <div>
                    {Object.entries(value).map(([subKey, subValue]) => (
                        <p key={subKey}>
                            <strong>{subKey}:</strong>{" "}
                            {typeof subValue === "object" && subValue !== null
                                ? renderValue(subValue)
                                : String(subValue ?? "-")}
                        </p>
                    ))}
                </div>
            );
        }

        return String(value);
    };

    return (
        <div className="page-card">

            {assign && (
                <AddItemButton
                    onOpen={() =>
                        navigate("/assignmentform", {
                            state: { asset }
                        })
                    }
                    BtnName="Assign From"
                />
            )}

            <h2>Asset Details</h2>

            <div className="details-grid">
                {Object.entries(asset).map(([key, value]) => (
                    <div key={key} className="detail-item">
                        <strong>{key}</strong>
                        <div>{renderValue(value)}</div>
                    </div>
                ))}
            </div>

            <button
                onClick={() => navigate(-1)}
                className="icon-btn"
            >
                Back
            </button>

        </div>
    );
}
