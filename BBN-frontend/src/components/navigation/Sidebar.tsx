import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FolderKanban,
  FileText,
  AlertCircle,
  Settings,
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
    path: "/events",
    icon: <CalendarDays size={18} />,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: <FolderKanban size={18} />,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: <FileText size={18} />,
  },
  {
    label: "Issues",
    path: "/issues",
    icon: <AlertCircle size={18} />,
  },
  {
    label: "Members",
    path: "/members",
    icon: <Users size={18} />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <Settings size={18} />,
  },
];

function Sidebar({ items = defaultItems }: SidebarProps) {
  return (
    <aside className="bbn-sidebar">
      <div className="bbn-sidebar-header">
        <div className="bbn-sidebar-logo">BB</div>

        <div>
          <strong>BBN</strong>
          <span>Workspace</span>
        </div>
      </div>

      <nav className="bbn-sidebar-nav">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `bbn-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;