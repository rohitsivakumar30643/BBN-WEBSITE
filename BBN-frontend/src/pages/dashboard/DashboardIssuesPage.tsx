import { useState, type FormEvent } from "react";

export type IssueStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export interface IssueItem {
  id: string;
  title: string;
  category: string;
  description: string;
  status: IssueStatus;
  createdBy: string;
}

const INITIAL_ISSUES: IssueItem[] = [
  {
    id: "ISS-101",
    title: "Gateway / Auth session check",
    category: "Authentication",
    description: "Verify role & token persistence across dashboard routes.",
    status: "IN_PROGRESS",
    createdBy: "2400030643",
  },
  {
    id: "ISS-102",
    title: "Event registration slot confirmation",
    category: "Events",
    description: "Check seat count update after member registration.",
    status: "OPEN",
    createdBy: "2400030101",
  },
];

const fieldStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid rgba(148, 163, 184, 0.25)",
  background: "#0d1124",
  color: "#f8fafc",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default function DashboardIssuesPage() {
  const currentRole = (localStorage.getItem("role") || "MEMBER").toUpperCase();
  const currentUser = localStorage.getItem("username") || "2400030643";
  const canManageStatus = ["ADMIN", "PRESIDENT", "VICE_PRESIDENT", "TEAM_LEAD"].includes(
    currentRole
  );

  const [issues, setIssues] = useState<IssueItem[]>(INITIAL_ISSUES);
  const [filterStatus, setFilterStatus] = useState<"ALL" | IssueStatus>("ALL");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Portal / UI",
    description: "",
  });

  const handleCreateIssue = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const newIssue: IssueItem = {
      id: `ISS-${103 + issues.length}`,
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim() || "Reported from BBN workspace.",
      status: "OPEN",
      createdBy: currentUser,
    };

    setIssues((prev) => [newIssue, ...prev]);
    setForm({ title: "", category: "Portal / UI", description: "" });
    setMessage(`Created ${newIssue.id}: ${newIssue.title}`);
  };

  const handleStatusChange = (id: string, status: IssueStatus) => {
    setIssues((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    setMessage(`Updated ${id} status to ${status}.`);
  };

  const visibleIssues = issues.filter((item) => {
    const matchesStatus =
      filterStatus === "ALL" ? true : item.status === filterStatus;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.createdBy.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div
      style={{
        padding: "32px",
        minHeight: "100vh",
        background: "#070618",
        color: "#f8fafc",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "#60a5fa",
            }}
          >
            ROLE: {currentRole}
          </span>
          <h1 style={{ margin: "6px 0 4px", fontSize: "28px" }}>
            Issues &amp; Support
          </h1>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
            Raise issues, track resolution status, and search reported items.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Search ID, title, category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...fieldStyle, width: "230px" }}
          />
          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value as "ALL" | IssueStatus)
            }
            style={{ ...fieldStyle, width: "160px" }}
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
          </select>
        </div>
      </div>

      {message && (
        <div
          style={{
            padding: "12px 16px",
            marginBottom: "20px",
            borderRadius: "10px",
            background: "rgba(37, 99, 235, 0.16)",
            border: "1px solid rgba(96, 165, 250, 0.4)",
            color: "#dbeafe",
            fontSize: "14px",
          }}
        >
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreateIssue}
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 2fr auto",
          gap: "12px",
          padding: "20px",
          marginBottom: "24px",
          borderRadius: "14px",
          background: "rgba(15, 23, 42, 0.85)",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        <input
          type="text"
          placeholder="Issue title"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          style={fieldStyle}
          required
        />
        <select
          value={form.category}
          onChange={(e) =>
            setForm((p) => ({ ...p, category: e.target.value }))
          }
          style={fieldStyle}
        >
          <option value="Portal / UI">Portal / UI</option>
          <option value="Authentication">Authentication</option>
          <option value="Events">Events</option>
          <option value="Projects">Projects</option>
        </select>
        <input
          type="text"
          placeholder="Describe the issue briefly..."
          value={form.description}
          onChange={(e) =>
            setForm((p) => ({ ...p, description: e.target.value }))
          }
          style={fieldStyle}
        />
        <button
          type="submit"
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            background: "#2563eb",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "14px",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          + Raise Issue
        </button>
      </form>

      <div style={{ display: "grid", gap: "12px" }}>
        {visibleIssues.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
              padding: "16px 20px",
              borderRadius: "12px",
              background: "rgba(15, 23, 42, 0.85)",
              border: "1px solid rgba(148, 163, 184, 0.16)",
            }}
          >
            <div>
              <div style={{ fontSize: "12px", color: "#60a5fa", fontWeight: 700 }}>
                {item.id} • {item.category} • By {item.createdBy}
              </div>
              <h3 style={{ margin: "4px 0", fontSize: "17px" }}>{item.title}</h3>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: "13px" }}>
                {item.description}
              </p>
            </div>

            {canManageStatus ? (
              <select
                value={item.status}
                onChange={(e) =>
                  handleStatusChange(item.id, e.target.value as IssueStatus)
                }
                style={{ ...fieldStyle, width: "160px" }}
              >
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>
            ) : (
              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700,
                  background: "rgba(59, 130, 246, 0.16)",
                  color: "#93c5fd",
                }}
              >
                {item.status}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}