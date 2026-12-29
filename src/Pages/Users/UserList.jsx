import { useEffect, useState } from "react";
import {
    addUsers,
    getUsers
} from "../../Services/ProductService/getUserService";
import { useAuth } from "../../Hooks/useAuth";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
import CommonModal from "../../Components/Common/Modal/CommonModal";
import "../../css/form.css";
import "../../css/UserList.css";
import { useNavigate } from "react-router-dom";

export default function UserList() {
    const navigate = useNavigate();
    const { token } = useAuth();

    const [user, setUser] = useState([]);
    const [open, setOpen] = useState(false);

    const [users, setUsers] = useState({
        name: "",
        username: "",
        password: "",
        role: ""
    });

    const fetchUsers = async () => {
        try {
            const response = await getUsers(token, "users");
            const data = response?.content ?? response?.data ?? response;
            setUser(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Fetch Users Error:", error);
        }
    };

    useEffect(() => {
        if (token) fetchUsers();
    }, [token]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUsers(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const saveUser = async (e) => {
        e.preventDefault();
        try {
            await addUsers(token, users);
            await fetchUsers();
            setUsers({
                name: "",
                username: "",
                password: "",
                role: ""
            });
            setOpen(false);
        } catch (error) {
            console.error("Save User Error:", error);
        }
    };

    const closeModal = () => {
        setUsers({
            name: "",
            username: "",
            password: "",
            role: ""
        });
        setOpen(false);
    };

    return (
        <div className="user-page">
            <div className="user-header">
                <div>
                    <h2>User Management</h2>
                    <p>Manage system users and their roles</p>
                </div>
                <AddItemButton
                    onOpen={() => setOpen(true)}
                    BtnName="User"
                />
            </div>

             <div className="user-grid">
                {user.length > 0 ? (
                    user.map(item => (
                        <div className="user-card" key={item.id}>
                            <div className="user-card-top">
                                <div className="user-avatar">
                                    {item.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>

                                <span className="user-role">
                                    {typeof item.role === "object"
                                        ? item.role?.name || "User"
                                        : item.role || "User"}
                                </span>
                            </div>

                            <div className="user-info">
                                <h3>{item.name || "Unknown User"}</h3>
                                <p>@{item.username || "-"}</p>
                            </div>

                            <div className="user-card-footer">
                                <span>User ID: {item.id}</span>

                                <button
                                    className="icon-btn"
                                    onClick={() =>
                                        navigate("/details", {
                                            state: { asset: item }
                                        })
                                    }
                                >
                                    Details
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="user-empty">
                        <h3>No Users Found</h3>
                        <p>Add a new user to get started.</p>
                    </div>
                )}
            </div>

            <CommonModal
                show={open}
                title="Add User"
                value={users}
                onChange={handleChange}
                onSubmit={saveUser}
                onClose={closeModal}
            />
        </div>
    );
}