
import { useEffect, useState } from "react";
import {
    addUsers,
    getUsers
} from "../../Services/ProductService/getUserService";

import { useAuth } from "../../Hooks/useAuth";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
import CommonModal from "../../Components/Common/Modal/CommonModal";
import "../../css/form.css";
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

    // Fetch Users
    const fetchUsers = async () => {
        try {
            const response = await getUsers(token, "users");
            setUser(response);
        } catch (error) {
            console.error("Fetch Users Error:", error);
        }
    };

    useEffect(() => {
        if (token) {
            fetchUsers();
        }
    }, [token]);

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setUsers(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Save User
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

    // Close Modal
    const closeModal = () => {
        setUsers({
            name: "",
            username: "",
            password: "",
            role: ""
        });

        setOpen(false);
    };



    const tableKeys = user.length > 0
        ? Object.keys(user[0])
        : [];

    return (
        <div>

            <table>
                <thead>
                    <tr>
                        <th>Id</th>

                        {tableKeys
                            .filter(key => key !== "id")
                            .map(key => (
                                <th key={key}>
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </th>
                            ))}

                        <th>Detail</th>
                    </tr>
                </thead>

                <tbody>
                    {user.map(item => (
                        <tr key={item.id}>

                            <td>{item.id}</td>

                            {tableKeys
                                .filter(key => key !== "id")
                                .map(key => (
                                    <td key={key}>
                                        {typeof item[key] === "object"
                                            ? item[key]?.name ?? "-"
                                            : item[key] ?? "-"
                                        }
                                    </td>
                                ))}

                            <td>
                                <button
                                    className="icon-btn"
                                    onClick={() => {
                                        console.log("Edit User:", item);
                                    }}
                                >
                                    ✎
                                </button>

                                <button
                                    className="icon-btn"
                                    onClick={() =>
                                        navigate("/details", {
                                            state: {
                                                asset: item
                                            }
                                        })
                                    }
                                >
                                    Details
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>

            <AddItemButton
                onOpen={() => setOpen(true)}
                BtnName="User"
            />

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
