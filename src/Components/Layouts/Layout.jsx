import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./Topbar";
import "../../CSS/Layout.css";
export default function Layout() {
    
    return (
        <div className="app">

            <Sidebar />
              <TopBar />

            <main className="main">

               
                <section className="content" style={{marginTop: "70px"}}>
                    <Outlet />
                    
                </section>
                
            </main>

        </div>
    );
}