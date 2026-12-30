
import { useEffect, useMemo, useState } from "react";
import "./RoleManagement.css";
import { useAuth } from "../../Hooks/useAuth";
import { getRole ,addRole} from "../../Services/roleService";
import { getPermission, asignRolePermission } from "../../Services/permessionService";
import AddItemButton from "../../Components/Common/Button/AddItemButton";

export default function RoleManagement() {
    const { token } = useAuth();
    const [open,setOpen]=useState(false);
    const [newRoleName, setNewRoleName] = useState("");
    const [adding,setAdding]=useState(false)
    const [roles, setRoles] = useState([]);
    const [permissionGroups, setPermissionGroup] = useState([]);
    const [selectedRoleId, setSelectedRoleId] = useState(null);
    const [savedMessage, setSavedMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!token) return;
        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");
                const [roleResponse, permissionResponse] = await Promise.all([
                    getRole(),
                    getPermission()
                ]);
                setRoles(roleResponse);
                setPermissionGroup(permissionResponse);
                if (roleResponse.length > 0) {
                    setSelectedRoleId(roleResponse[0].id);
                }
            } catch (error) {
                console.error("Fetch Data Error:", error);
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

    const togglePermission = (permissionId) => {
        const permission = permissionGroups.find(p => p.id === permissionId);
        if (!permission || !selectedRole) return;
        setRoles(currentRoles =>
            currentRoles.map(role => {
                if (role.id !== selectedRoleId) return role;
                
                const hasPermission = role.permissions.some(p => p.id === permissionId);
                return {
                    ...role,
                    permissions: hasPermission
                        ? role.permissions.filter(p => p.id !== permissionId)
                        : [...role.permissions, permission]
                };
            })
        );
        setSavedMessage("");
        setError("");
    };
    const handleAddRole = async () => {
    const name = newRoleName.trim();

    if (!name) {
        setError("Please enter role name.");
        return;
    }

    if (roles.some(role => role.name.toUpperCase() === name.toUpperCase())) {
        setError("Role already exists.");
        return;
    }

    try {
        setAdding(true);
        setError("");
        setSavedMessage("");

        await addRole(name);

        const updatedRoles = await getRole();

        setRoles(updatedRoles);

        const newRole = updatedRoles.find(
            role => role.name.toUpperCase() === name.toUpperCase()
        );

        if (newRole) {
            setSelectedRoleId(newRole.id);
        }

        setNewRoleName("");
        setSavedMessage("Role created successfully!");

    } catch (error) {
        console.error("Add Role Error:", error);
        setError(error.message || "Failed to create role.");
    } finally {
        setAdding(false);
    }
};

    const handleSave = async () => {
        if (!selectedRole || saving) return;
        try {
            setSaving(true);
            setError("");
            setSavedMessage("");
            const data = {
                rolename: selectedRole.name,
                permission: selectedRole.permissions.map(p => p.name)
            };
            
            await asignRolePermission(data);
            setSavedMessage("Permissions saved successfully!");
        } catch (error) {
            console.error("Save Permission Error:", error);
            setError(error.message || "Failed to save permissions.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="role-page">
            {/* Header */}
            <header className="role-page__header">
                <div>
                    <p className="role-page__eyebrow">SYSTEM SETTINGS</p>
                    <h1>Role Management</h1>
                    <p className="role-page__subtitle">
                        Manage roles and control what each role can access.
                    </p>
                </div>
                <span className="role-page__count">{roles.length} Roles</span>
            </header>
            <section className="role-layout">
                {/* Role List */}
                <aside className="role-panel">
                    {open &&  
                        <div className="role-add">
                            <input
                                type="text"
                                placeholder="Enter role name"
                                value={newRoleName}
                                onChange={(e) => setNewRoleName(e.target.value)}
                            />
                             <button
                                type="button"
                                onClick={handleAddRole}
                                disabled={adding}
                            >
                                {adding ? "Adding..." : "+ Add Role"}
                            </button>
                        </div> 
                    }
                    <div className="role-panel__heading">
                        <h2>Roles</h2>
                        <span>{roles.length}</span>
                    </div>
                    <div className="role-list">
                        {loading && <p>Loading roles...</p>}
                        {error && !selectedRole && (
                            <p className="error-message">{error}</p>
                        )}
                        {roles.map(role => (
                            <button
                                type="button"
                                key={role.id}
                                className={`role-list__item ${selectedRoleId === role.id ? "is-active" : ""}`}
                                onClick={() => {
                                    setSelectedRoleId(role.id);
                                    setSavedMessage("");
                                    setError("");
                                }}
                            >
                                <span className="role-list__avatar">
                                    {role.name.charAt(0)}
                                </span>
                                <span className="role-list__details">
                                    <strong>{role.name}</strong>
                                    <small>{role.permissions.length} permissions</small>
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
                            {/* Permission Header */}
                            <div className="permission-panel__header">
                                <div>
                                    <p className="role-page__eyebrow">ROLE PERMISSIONS</p>
                                    <h2>{selectedRole.name}</h2>
                                    <p>{selectedRole.description}</p>
                                </div>
                                <span className="permission-total">
                                    {selectedRole.permissions.length} selected
                                </span>
                            </div>
                            {/* Permission List */}
                            <div className="permission-groups">
                                <section className="permission-group">
                                    <h3>Permissions</h3>
                                    <div className="permission-options">
                                        {permissionGroups.map(permission => (
                                            <label className="permission-option" key={permission.id}>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRole.permissions.some(p => p.id === permission.id)}
                                                    onChange={() => togglePermission(permission.id)}
                                                    disabled={selectedRole.name.toUpperCase() === "ADMIN"}
                                                />
                                                <span>{permission.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </section>
                            </div>
                            {/* Admin Notice */}
                            {selectedRole.name.toUpperCase() === "ADMIN" && (
                                <p className="role-admin-note">
                                    Admin permissions are locked.
                                </p>
                            )}
                            {/* Save Footer */}
                            <div className="permission-footer">
                                <div className="save-message" role="status">
                                    {savedMessage && (
                                        <span className="success-message">{savedMessage}</span>
                                    )}
                                    {error && (
                                        <span className="error-message">{error}</span>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    className="save-button"
                                    onClick={handleSave}
                                    disabled={saving || selectedRole.name.toUpperCase() === "ADMIN"}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </>
                    )}
                    {!loading && !selectedRole && <p>No roles available.</p>}
                </section>
            </section>
            <AddItemButton BtnName="Add Role" onOpen={()=>setOpen(true)}/>
        </main>
    );
}
