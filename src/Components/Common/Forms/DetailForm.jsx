import "../../../css/DetailForm.css"
import { useLocation, useNavigate } from "react-router-dom";

export default function AssetDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const asset = location.state?.asset;

    if (!asset) {
        return <h3>Asset Not Found</h3>;
    }

    return (
        <div className="page-card">

            <h2>Asset Details</h2>

            <div className="details-grid">

                {Object.entries(asset).map(([key, value]) => {

                    if (value === null || value === undefined) {
                        value = "-";
                    }

                    if (typeof value === "object") {
                        return (
                            <div key={key} className="detail-item">
                                <strong>{key}</strong>

                                <div>
                                    {Object.entries(value).map(
                                        ([subKey, subValue]) => (
                                            <p key={subKey}>
                                                <strong>{subKey}:</strong>{" "}
                                                {subValue ?? "-"}
                                            </p>
                                        )
                                    )}
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div key={key} className="detail-item">
                            <strong>{key}</strong>
                            <p>{String(value)}</p>
                        </div>
                    );
                })}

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
