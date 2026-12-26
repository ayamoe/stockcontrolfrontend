
import { useEffect, useState } from "react";
import {
    createDepartment,
    getDepartment
} from "../../Services/departmentService";
import { useAuth } from "../../Hooks/useAuth";
import CommonModal from "../../Components/Common/Modal/CommonModal";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
export default function Department() {
    const { token } = useAuth();

    const [dept, setDept] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        location: ""
    });

    // Fetch Department
    const fetchDept = async () => {
        try {
            const response = await getDepartment(token);
            setDept(response);
        } catch (error) {
            console.error("Department fetch failed:", error);
        }
    };

    useEffect(() => {
        if (token) fetchDept();
    }, [token]);

    // Handle Input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Create Department
    const addDept = async (e) => {
        e.preventDefault();

        try {
            await createDepartment(
                token,
                formData.name,
                formData.location
            );

            await fetchDept();

            setFormData({
                name: "",
                location: ""    
            });

            setShowModal(false);

        } catch (error) {
            console.error("Department creation failed:", error);
        }
    };

    return (
        <div className="department-page">

            {/* Department Table */}
            <table>
                <thead>
                    <tr>
                        {dept.length > 0 &&
                            Object.keys(dept[0]).map(key => (
                                <th key={key}>{key}</th>
                            ))
                        }
                    </tr>
                </thead>

                <tbody>
                    {dept.map(item => (
                        <tr key={item.id}>
                            {Object.entries(item).map(([key, value]) => (
                                <td key={key}>{value ?? "-"}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>

                {/* Common Modal */}
                <CommonModal
                show={showModal}
                title="Create Department"
                value={formData}
                onChange={handleChange}
                onSubmit={addDept}
                onClose={() => setShowModal(false)}
               />
               <AddItemButton onOpen={()=>setShowModal(true)} BtnName="Department"/>

        </div>
    );
}
