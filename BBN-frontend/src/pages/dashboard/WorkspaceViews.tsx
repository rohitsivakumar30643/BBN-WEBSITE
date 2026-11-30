import { useState } from "react";
import Projects from "../Projects/Projects";
import Events from "../Events/Events";

export function DashboardEventsView() {
  return <Events />;
}

export function DashboardProjectsView() {
  return (
    <div className="bbn-workspace-page">
      <div className="bbn-workspace-header">
        <span className="bbn-workspace-eyebrow">BBN WORKSPACE</span>
        <h1>Projects</h1>
        <p>Explore and track ongoing wing and community projects.</p>
      </div>
      <Projects />
    </div>
  );
}

export function DashboardReportsView() {
  const role = (localStorage.getItem("role") || "MEMBER").toUpperCase();
  const canViewAll = ["ADMIN", "PRESIDENT", "VICE_PRESIDENT", "TEAM_LEAD"].includes(role);

  return (
    <div className="bbn-workspace-page">
      <div className="bbn-workspace-header">
        <span className="bbn-workspace-eyebrow">{role} WORKSPACE</span>
        <h1>Reports</h1>
        <p>
          {canViewAll
            ? "Wing performance summaries, event attendance, and activity reports."
            : "Your personal participation and activity summary."}
        </p>
      </div>

      <div className="bbn-workspace-grid">
        <div className="bbn-workspace-card">
          <h3>Event Participation Report</h3>
          <p>Summary of registered and attended BBN sessions.</p>
          <strong>Status: Up to date</strong>
        </div>
        <div className="bbn-workspace-card">
          <h3>Wing Activity Report</h3>
          <p>
            {canViewAll
              ? "Review wing deliverables and milestone completions."
              : "View updates from your enrolled BBN wing."}
          </p>
          <strong>Role: {role}</strong>
        </div>
      </div>
    </div>
  );
}

export function DashboardIssuesView() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issues, setIssues] = useState([
    {
      id: "ISS-101",
      title: "Gateway / Auth session check",
      status: "Under Review",
    },
  ]);

  const handleAddIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIssues((prev) => [
      {
        id: `ISS-${102 + prev.length}`,
        title: title.trim(),
        status: "Open",
      },
      ...prev,
    ]);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="bbn-workspace-page">
      <div className="bbn-workspace-header">
        <span className="bbn-workspace-eyebrow">BBN WORKSPACE</span>
        <h1>Issues &amp; Support</h1>
        <p>Report portal issues, event queries, or wing blockers.</p>
      </div>

      <form onSubmit={handleAddIssue} className="bbn-workspace-form">
        <input
          type="text"
          placeholder="Issue title (e.g., Event registration delay)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Short details (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Submit Issue</button>
      </form>

      <div className="bbn-workspace-list">
        {issues.map((item) => (
          <div key={item.id} className="bbn-workspace-row">
            <div>
              <strong>{item.id}</strong> — {item.title}
            </div>
            <span>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardMembersView() {
  const role = (localStorage.getItem("role") || "MEMBER").toUpperCase();
  const username = localStorage.getItem("username") || "Member";

  return (
    <div className="bbn-workspace-page">
      <div className="bbn-workspace-header">
        <span className="bbn-workspace-eyebrow">{role} WORKSPACE</span>
        <h1>Members</h1>
        <p>Active BBN community members and role assignments.</p>
      </div>

      <div className="bbn-workspace-list">
        <div className="bbn-workspace-row">
          <div>
            <strong>{username}</strong>
          </div>
          <span>{role}</span>
        </div>
      </div>
    </div>
  );
}

export function DashboardSettingsView() {
  const role = (localStorage.getItem("role") || "MEMBER").toUpperCase();
  const username = localStorage.getItem("username") || "Member";

  return (
    <div className="bbn-workspace-page">
      <div className="bbn-workspace-header">
        <span className="bbn-workspace-eyebrow">{role} WORKSPACE</span>
        <h1>Account Settings</h1>
        <p>Signed-in account details and session preferences.</p>
      </div>

      <div className="bbn-workspace-card">
        <p>
          <strong>Username / ID:</strong> {username}
        </p>
        <p>
          <strong>Assigned Role:</strong> {role}
        </p>
      </div>
    </div>
  );
}