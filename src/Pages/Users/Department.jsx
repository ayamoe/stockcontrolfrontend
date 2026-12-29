import { useEffect, useState } from "react";
import {
    createDepartment,
    getDepartment
} from "../../Services/departmentService";
import { useAuth } from "../../Hooks/useAuth";
import CommonModal from "../../Components/Common/Modal/CommonModal";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
import "../../css/department.css"
export default function Department() {
    const { token } = useAuth();
    const [dept, setDept] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        location: ""
    });

    const fetchDept = async () => {
        try {
            const response = await getDepartment(token);
            const departments = response?.content ?? response?.data ?? response;
            setDept(Array.isArray(departments) ? departments : []);
        } catch (error) {
            console.error("Department fetch failed:", error);
        }
    };

    useEffect(() => {
        if (token) fetchDept();
    }, [token]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addDept = async (e) => {
        e.preventDefault();

        try {
            await createDepartment(token, formData.name, formData.location);
            await fetchDept();

            setFormData({ name: "", location: "" });
            setShowModal(false);
        } catch (error) {
            console.error("Department creation failed:", error);
        }
    };

    return (
        <div className="department-page">
            <div className="department-header">
                <div>
                    <h2>Departments</h2>
                    <p>Manage your organization departments</p>
                </div>
                <AddItemButton
                    onOpen={() => setShowModal(true)}
                    BtnName="Department"
                />
            </div>

            <div className="department-grid">
                {dept.length > 0 ? (
                    dept.map((item) => (
                        <div className="department-card" key={item.id}>
                            <div className="department-icon">
                                <span>🏢</span>
                            </div>

                            <div className="department-info">
                                <h3>{item.name || "-"}</h3>
                                <p>
                                    <span>📍</span>
                                    {item.location || "No Location"}
                                </p>
                            </div>

                            <div className="department-id">
                                Department ID: {item.id}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-department">
                        <h3>No Departments Found</h3>
                        <p>Create your first department.</p>
                    </div>
                )}
            </div>

            <CommonModal
                show={showModal}
                title="Create Department"
                value={formData}
                onChange={handleChange}
                onSubmit={addDept}
                onClose={() => setShowModal(false)}
            />
        </div>
    );
}