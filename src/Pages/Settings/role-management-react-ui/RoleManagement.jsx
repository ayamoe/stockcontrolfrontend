
import { useEffect, useMemo, useState } from "react";
import "./RoleManagement.css";
import { useAuth } from "../../../Hooks/useAuth";
import { getRole } from "../../../Services/roleService";
import { getPermission,asignRolePermission} from "../../../Services/permessionService";

export default function RoleManagement({ name }) {
    const { token } = useAuth();
    const [roles, setRoles] = useState([]);
    const [permissionGroups, setPermissionGroup] = useState([]);
    const [selectedRoleId, setSelectedRoleId] = useState(null);
    const [savedMessage, setSavedMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!token) return;

        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");

                const [roleResponse, permissionResponse] = await Promise.all([
                    getRole(token),
                    getPermission(token)
                ]);

                setRoles(roleResponse);
                setPermissionGroup(permissionResponse);

                if (roleResponse.length > 0) {
                    setSelectedRoleId(roleResponse[0].id);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setError("Failed to load roles or permissions.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

   
    const selectedRole = useMemo(
        () => roles.find(role => role.id === selectedRoleId),
        [roles, selectedRoleId]
    );

    // Toggle permission
    const togglePermission = (permissionId) => {
        const permission = permissionGroups.find(
            p => p.id === permissionId
        );
        if (!permission) return;
        setRoles(currentRoles =>
            currentRoles.map(role => {
                if (role.id !== selectedRoleId) return role;
                const hasPermission = role.permissions.some(
                    p => p.id === permissionId
                );
                return {
                    ...role,
                    permissions: hasPermission
                        ? role.permissions.filter(
                            p => p.id !== permissionId
                        )
                        : [...role.permissions, permission]
                };
            })
        );

        setSavedMessage("");
    };

    // Save permissions
    const handleSave = () => {
        console.log("Updated role:", selectedRole);
        const data = {
            rolename : selectedRole.name,
            permission : selectedRole.permissions.map(p => p.name)
        }
       asignRolePermission(token,data)
    };

    return (
        <main className="role-page">
            <header className="role-page__header">
                <div>
                    <p className="role-page__eyebrow">SYSTEM SETTINGS</p>
                    <h1>Role Management</h1>
                    <p className="role-page__subtitle">
                        Manage roles and control what each role can access.
                    </p>
                </div>
                <span className="role-page__count">
                    {roles.length} Roles
                </span>
            </header>

            <section className="role-layout">
                {/* Role List */}
                <aside className="role-panel">
                    <div className="role-panel__heading">
                        <h2>Roles</h2>
                        <span>{roles.length}</span>
                    </div>

                    <div className="role-list">
                        {loading && <p>Loading roles...</p>}
                        {error && <p>{error}</p>}

                        {roles.map(role => (
                            <button
                                type="button"
                                key={role.id}
                                className={`role-list__item ${
                                    selectedRoleId === role.id ? "is-active" : ""
                                }`}
                                onClick={() => {
                                    setSelectedRoleId(role.id);
                                    setSavedMessage("");
                                }}
                            >
                                <span className="role-list__avatar">
                                    {role.name.charAt(0)}
                                </span>

                                <span className="role-list__details">
                                    <strong>{role.name}</strong>
                                    <small>
                                        {role.permissions.length} permissions
                                    </small>
                                </span>

                                <span className="role-list__arrow">›</span>
                            </button>
                        ))}
                    </div>

                    <p className="role-panel__note">
                        Role creation and deletion can be added later.
                    </p>
                </aside>

                {/* Permission Panel */}
                <section className="permission-panel">
                    {selectedRole && (
                        <>
                            <div className="permission-panel__header">
                                <div>
                                    <p className="role-page__eyebrow">
                                        ROLE PERMISSIONS
                                    </p>
                                    <h2>{selectedRole.name}</h2>
                                    <p>{selectedRole.description}</p>
                                </div>

                                <span className="permission-total">
                                    {selectedRole.permissions.length} selected
                                </span>
                            </div>

                            <div className="permission-groups">
                                <section className="permission-group">
                                    <h3>Permissions</h3>

                                    <div className="permission-options">
                                        {permissionGroups.map(permission => (
                                            <label
                                                className="permission-option"
                                                key={permission.id}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRole.permissions.some(
                                                        p => p.id === permission.id
                                                    )}
                                                    onChange={() =>
                                                        togglePermission(permission.id)
                                                    }
                                                    disabled={
                                                        selectedRole.name.toUpperCase() === "ADMIN"
                                                    }
                                                />
                                                <span>{permission.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            {selectedRole.name.toUpperCase() === "ADMIN" && (
                                <p className="role-admin-note">
                                    Admin permissions are locked.
                                </p>
                            )}

                            <div className="permission-footer">
                                <span className="save-message" role="status">
                                    {savedMessage}
                                </span>

                                <button
                                    type="button"
                                    className="save-button"
                                    onClick={handleSave}
                                    disabled={
                                        selectedRole.name.toUpperCase() === "ADMIN"
                                    }
                                >
                                    Save Changes
                                </button>
                            </div>
                        </>
                    )}

                    {!loading && !selectedRole && (
                        <p>No roles available.</p>
                    )}
                </section>
            </section>
        </main>
    );
}
