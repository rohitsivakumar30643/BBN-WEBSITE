import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <div className="dashboard-body" style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />

        <main className="dashboard-content" style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;