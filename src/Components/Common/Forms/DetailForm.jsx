import "../../../css/DetailForm.css"
import { useLocation, useNavigate } from "react-router-dom";
import AddItemButton from "../Button/AddItemButton";

export default function AssetDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const asset = location.state?.asset;
    const assign = location.state?.assign;
     console.log(asset);
    if (!asset) {
        return <h3>Asset Not Found</h3>;
    }

    return (
        <div className="page-card">
          {assign && <AddItemButton onOpen={()=>(navigate("/assignmentform",{
            state : ""
           }))} BtnName="Assign From"/> }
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
                                                {Array.isArray(subValue)
                                                    ? subValue.map(item => item.name ).join(" / ")
                                                    : typeof subValue === "object" && subValue !== null
                                                        ? subValue.name
                                                        : subValue ?? "-"
                                                }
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
