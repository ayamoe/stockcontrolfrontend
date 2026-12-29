
import { useEffect, useState } from "react";
import FormActionButton from "../Button/FormActionButton";
import "./AssetTransfer.css";
import { useNavigate, useLocation } from "react-router-dom";
import { getDepartment } from "../../../Services/departmentService";
import { getAssignment, getAssignmentById, setAssignment } from "../../../Services/assignmentService";
import { useAuth } from "../../../Hooks/useAuth";

export default function FixeAssetForm() {
    const { token,currentUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const asset = location.state?.asset;

    const [dept, setDept] = useState([]);
    const [fromDeptId, setFromDeptId] = useState("");
    const [toDeptId, setToDeptId] = useState("");
    const [userId, setUserId] = useState(currentUser.id);
    const [date, setDate] = useState("");
    const [transferUser, setTransferUser] = useState("");
    const [receiveUser, setReceiveUser] = useState("");
    const [remarks, setRemarks] = useState("");
    const [loading, setLoading] = useState(false);

   useEffect(() => {
    const loadData = async () => {
        try {
            // Load departments
            const deptResponse = await getDepartment(token);

            setDept(
                deptResponse?.content ||
                deptResponse?.data?.content ||
                deptResponse?.data ||
                deptResponse ||
                []
            );

            // Load previous assignment history
            const lastAssignId = asset?.item?.last_assign_id;

            if (lastAssignId != null) {
                console.log("Loading Assignment History:", lastAssignId);

                const response = await getAssignmentById(
                    token,
                    lastAssignId
                );

                console.log("Assignment History:", response);

                // Set previous department as Transfer From
                setFromDeptId(
                    String(response.toDepartment?.id ?? response.toDepartment ?? "")
                );

                // Set previous receiver as Transfer User
                setTransferUser(response.receiveUser || "");
            }

        } catch (error) {
            console.error("Load Data Error:", error);
        }
    };

    if (token && asset) {
        loadData();
    }
}, [token, asset]);

    const handleAssignment = async () => {
        if (!fromDeptId || !toDeptId || !date || !transferUser || !receiveUser) {
            alert("Please fill in all required fields");
            return;
        }

        if (fromDeptId === toDeptId) {
            alert("Transfer From and Transfer To departments must be different");
            return;
        }

        try {
            setLoading(true);

            const response = await setAssignment(token, {
                itemId: asset.item.id,
                assignId: asset.id,
                userId: userId,
                quantity: 1,
                fromDeptId: Number(fromDeptId),
                toDeptId: Number(toDeptId),
                date: date,
                transferUser: transferUser,
                receiveUser: receiveUser,
                type: "TRANSFER",
                remarks: remarks
            });

            console.log("Assignment Success:", response);
            alert("Asset transferred successfully!");
            navigate("/assignmenttable");

        } catch (error) {
            console.error("Assignment Error:", error);
            alert(error.message || "Assignment failed");
        } finally {
            setLoading(false);
        }
    };

    if (!asset) return <h3>Asset Not Found</h3>;

    return (
        <div className="transfer-page">
            <div className="transfer-card">
                <div className="transfer-header">
                    <div>
                        <h2>IT Fixed Asset Transfer & Receive</h2>
                        <p>Fixed Asset Management Form</p>
                    </div>
                    <div className="transfer-number">
                        <label>Transfer No.</label>
                        <input type="text" placeholder="TRF-0001" disabled />
                    </div>
                </div>

                <div className="form-section">
                    <h3>Transfer Information</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Transfer Date</label>
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                    </div>
                </div>

                <div className="transfer-columns">
                    <div className="form-section">
                        <h3>Transfer From</h3>
                        <div className="form-group">
                            <label>Department</label>
                            <select value={fromDeptId} onChange={(e) => setFromDeptId(e.target.value)}>
                                <option value="">Select Department</option>
                                {dept.map((item) => (
                                    <option key={item.id} value={item.id}>{item.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Employee / Location</label>
                            <input type="text" placeholder="Current" value={transferUser} onChange={(e) => setTransferUser(e.target.value)} />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Transfer To</h3>
                        <div className="form-group">
                            <label>Department</label>
                            <select value={toDeptId} onChange={(e) => setToDeptId(e.target.value)}>
                                <option value="">Select Department</option>
                                {dept.map((item) => (
                                    <option key={item.id} value={item.id}>{item.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Employee / Location</label>
                            <input type="text" placeholder="New" value={receiveUser} onChange={(e) => setReceiveUser(e.target.value)} />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Fixed Asset Details</h3>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Asset ID</th>
                                    <th>Asset Name</th>
                                    <th>Serial Number</th>
                                    <th>Qty</th>
                                    <th>Condition</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>{asset.assetId || "-"}</td>
                                    <td>{asset.item?.name || "-"}</td>
                                    <td>{asset.item?.sn || "-"}</td>
                                    <td>1</td>
                                    <td>{asset.item?.condition || "-"}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Remarks</h3>
                    <textarea placeholder="Additional information or remarks..." value={remarks} onChange={(e) => setRemarks(e.target.value)} />
                </div>

                <div className="signature-section">
                    <div className="signature-box">
                        <div className="signature-line"></div>
                        <strong>Transferred By</strong>
                        <span>Name / Signature</span>
                        <span>Date</span>
                    </div>
                    <div className="signature-box">
                        <div className="signature-line"></div>
                        <strong>Received By</strong>
                        <span>Name / Signature</span>
                        <span>Date</span>
                    </div>
                    <div className="signature-box">
                        <div className="signature-line"></div>
                        <strong>Approved By</strong>
                        <span>Name / Signature</span>
                        <span>Date</span>
                    </div>
                </div>

                <button type="button" onClick={handleAssignment} disabled={loading}>
                    {loading ? "Submitting..." : "Submit Transfer"}
                </button>
            </div>

        </div>
    );
}
