
import {
    LayoutDashboard,
    Server,
    Monitor,
    Printer,
    Cctv,
    Network,
    Smartphone,
    Cable,
    Users,
    History,
    FileBarChart,
    Settings,
    Laptop,
    ChevronRight,
    ChevronDown,
    BatteryCharging,
    PhoneCall,
    ArrowLeftRight,
    Tv,
    Computer,
    Accessibility,
    Wrench,
    Speaker,
    Projector,
} from "lucide-react";
import "../../CSS/Layout.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../App";
import { useAuth } from "../../Hooks/useAuth";

export default function Nav() {
    const {currentUser}=useAuth();
    const navigate = useNavigate();
    const { setPageheader } = useApp();

    const [computerOpen, setComputerOpen] = useState(false);
    const [cctvOpen, setCCTVOpen] = useState(false);
    const [accessoriesOpen, setAccessoriesOpen] = useState(false);
    const [avOpen, setAvOpen] = useState(false);

    const goTo = (path) => {
        navigate(path);
    };

    const toggleIcon = (isOpen) => (
        <span className="nav-arrow">
            {isOpen
                ? <ChevronDown className="nav-arrow-icon" />
                : <ChevronRight className="nav-arrow-icon" />
            }
        </span>
    );

    return (
        <nav className="nav">

            {/* Dashboard */}
            <button
                className="nav-item"
                onClick={() => {
                    goTo("/");
                    setPageheader("dashboard");
                }}
            >
                <LayoutDashboard className="icon-item" />
                <span>Dashboard</span>
            </button>


            {/* IT SYSTEM */}
            <div className="nav-label">IT SYSTEM</div>

            <button
                className="nav-item"
                onClick={() => goTo("/server")}
            >
                <Server className="icon-item" />
                <span>Server</span>
            </button>

            {/* Computer */}
            <button
                type="button"
                className="nav-item"
                onClick={() => setComputerOpen(!computerOpen)}
                aria-expanded={computerOpen}
            >
                <Laptop className="icon-item" />
                <span>Computer</span>
                {toggleIcon(computerOpen)}
            </button>

            {computerOpen && (
                <div className="nav-children">

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/computer")}
                    >
                        <Laptop className="icon-item" />
                        <span>Laptop</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/monitor")}
                    >
                        <Monitor className="icon-item" />
                        <span>Monitor</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/ups")}
                    >
                        <BatteryCharging className="icon-item" />
                        <span>UPS</span>
                    </button>

                </div>
            )}

            <button
                className="nav-item"
                onClick={() => goTo("/printer")}
            >
                <Printer className="icon-item" />
                <span>Printer</span>
            </button>

            <button
                className="nav-item"
                onClick={() => goTo("/mobileDevice")}
            >
                <Smartphone className="icon-item" />
                <span>Mobile Device</span>
            </button>

            <button
                className="nav-item"
                onClick={() => goTo("/networkdevice")}
            >
                <Network className="icon-item" />
                <span>Network Device</span>
            </button>


            {/* ELV SYSTEM */}
            <div className="nav-label">ELV SYSTEM</div>

            <button
                type="button"
                className="nav-item"
                onClick={() => setCCTVOpen(!cctvOpen)}
                aria-expanded={cctvOpen}
            >
                <Cctv className="icon-item" />
                <span>CCTV System</span>
                {toggleIcon(cctvOpen)}
            </button>

            {cctvOpen && (
                <div className="nav-children">

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/cctv")}
                    >
                        <Cctv className="icon-item" />
                        <span>Camera</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/nvrdvr")}
                    >
                        <Network className="icon-item" />
                        <span>NVR / DVR</span>
                    </button>

                </div>
            )}

            <button
                className="nav-item"
                onClick={() => goTo("/pabx")}
            >
                <PhoneCall className="icon-item" />
                <span>PABX</span>
            </button>

            <button
                className="nav-item"
                onClick={() => goTo("/tv")}
            >
                <Tv className="icon-item" />
                <span>MATV</span>
            </button>


            {/* A.V SYSTEM */}
            <div className="nav-label">A.V SYSTEM</div>

            <button
                type="button"
                className="nav-item"
                onClick={() => setAvOpen(!avOpen)}
                aria-expanded={avOpen}
            >
                <Speaker className="icon-item" />
                <span>Audio & Visual</span>
                {toggleIcon(avOpen)}
            </button>

            {avOpen && (
                <div className="nav-children">

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/tv")}
                    >
                        <Tv className="icon-item" />
                        <span>TV</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/")}
                    >
                        <Speaker className="icon-item" />
                        <span>Sound System</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/")}
                    >
                        <Projector className="icon-item" />
                        <span>Projector</span>
                    </button>

                </div>
            )}


            {/* TOOLS & ACCESSORIES */}
            <div className="nav-label">TOOLS & ACCESSORIES</div>

            <button
                type="button"
                className="nav-item"
                onClick={() => setAccessoriesOpen(!accessoriesOpen)}
                aria-expanded={accessoriesOpen}
            >
                <Cable className="icon-item" />
                <span>Accessories</span>
                {toggleIcon(accessoriesOpen)}
            </button>

            {accessoriesOpen && (
                <div className="nav-children">

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/storageDevice")}
                    >
                        <FileBarChart className="icon-item" />
                        <span>Storage Device</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/computerParts")}
                    >
                        <Computer className="icon-item" />
                        <span>Computer Parts</span>
                    </button>

                    <button
                        className="nav-item nav-child"
                        onClick={() => goTo("/accessories")}
                    >
                        <Accessibility className="icon-item" />
                        <span>Other Accessories</span>
                    </button>

                </div>
            )}

            <button
                className="nav-item"
                onClick={() => goTo("/tools")}
            >
                <Wrench className="icon-item" />
                <span>IT Tools</span>
            </button>

            <button
                className="nav-item"
                onClick={() => goTo("/cable")}
            >
                <Cable className="icon-item" />
                <span>Cable</span>
            </button>


            {/* STOCK */}
            <div className="nav-label">STOCK</div>

            <button
                className="nav-item"
                onClick={() => goTo("/activitylog")}
            >
                <History className="icon-item" />
                <span>Stock Activity</span>
            </button>

            <button
                className="nav-item"
                onClick={() => goTo("/assignmenttable")}
            >
                <ArrowLeftRight className="icon-item" />
                <span>Stock Assignment</span>
            </button>


            {/* SYSTEM */}
            

            {["ADMIN", "Manager"].includes(currentUser?.role) && (
                <div>
                    <div className="nav-label">SYSTEM</div>

                        <button
                            className="nav-item"
                            onClick={() => goTo("/users")}
                        >
                            <Users className="icon-item" />
                            <span>Users</span>
                        </button>
                        <button
                            className="nav-item"
                            onClick={() => goTo("/department")}
                        >
                            <Users className="icon-item" />
                            <span>Department</span>
                        </button>

                        <button
                            className="nav-item"
                            onClick={() => goTo("/useractivity")}
                        >
                            <History className="icon-item" />
                            <span>User Activity</span>
                        </button>

                        <button
                            className="nav-item"
                            onClick={() => goTo("/reports")}
                        >
                            <FileBarChart className="icon-item" />
                            <span>Reports</span>
                        </button>
                        <button
                            className="nav-item"
                            onClick={() => goTo("/settings")}
                        >
                            <Settings className="icon-item" />
                            <span>Settings</span>
                        </button>
                </div>
            
        )}

        </nav>
    );
}
