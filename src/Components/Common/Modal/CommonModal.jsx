
import { useEffect, useState } from "react";
import "./CommonModal.css";
import { getRole } from "../../../Services/roleService";
import { useAuth } from "../../../Hooks/useAuth";

export default function CommonModal({
    show,
    title,
    value,
    onChange,
    onSubmit,
    onClose
}) {
    const { token } = useAuth();
    const [role, setRole] = useState([]);

    useEffect(() => {
        if (!show || !token) return;

        const fetchRole = async () => {
            try {
                const response = await getRole(token);
                setRole(response ?? []);
            } catch (error) {
                console.error("Failed to fetch roles:", error);
            }
        };

        fetchRole();
    }, [ show,token]);
  
    if (!show) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{title}</h3>
                <form onSubmit={onSubmit}>
                    {Object.keys(value).map(key => (
                        <div className="form-group" key={key}>
                            <label>
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>

                            {key === "role" ? (
                                <select
                                    name={key}
                                    value={value[key] ?? ""}
                                    onChange={onChange}
                                >
                                    <option value="">Select Role</option>
                                    {role.map(item => (
                                        <option key={item.id} value={item.name}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type="text"
                                    name={key}
                                    value={value[key] ?? ""}
                                    onChange={onChange}
                                    placeholder={`Enter ${key}`}
                                />
                            )}
                        </div>
                    ))}

                    <div className="modal-actions">
                        <button type="submit">Save</button>
                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
