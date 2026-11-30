import { Link, NavLink, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FolderKanban,
  FileText,
  AlertCircle,
  Settings,
  LogOut,
} from "lucide-react";

interface SidebarItem {
  label: string;
  path: string;
  icon: ReactNode;
}

interface SidebarProps {
  items?: SidebarItem[];
}

const defaultItems: SidebarItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <LayoutDashboard size={18} />,
  },
  {
    label: "Events",
    path: "/dashboard/events",
    icon: <CalendarDays size={18} />,
  },
  {
    label: "Projects",
    path: "/dashboard/projects",
    icon: <FolderKanban size={18} />,
  },
  {
    label: "Reports",
    path: "/dashboard/reports",
    icon: <FileText size={18} />,
  },
  {
    label: "Issues",
    path: "/dashboard/issues",
    icon: <AlertCircle size={18} />,
  },
  {
    label: "Members",
    path: "/dashboard/members",
    icon: <Users size={18} />,
  },
  {
    label: "Settings",
    path: "/dashboard/settings",
    icon: <Settings size={18} />,
  },
];

function Sidebar({ items = defaultItems }: SidebarProps) {
  const navigate = useNavigate();
  const role = (localStorage.getItem("role") || "MEMBER").toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="bbn-sidebar">
      <div className="bbn-sidebar-header">
        <Link to="/" className="bbn-sidebar-logo">
          <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
        </Link>

        <div>
          <strong>BBN</strong>
          <span>{role}</span>
        </div>
      </div>

      <nav className="bbn-sidebar-nav" aria-label="Workspace navigation">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `bbn-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="bbn-sidebar-footer">
        <button
          type="button"
          onClick={handleLogout}
          className="bbn-sidebar-link bbn-logout-btn"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;