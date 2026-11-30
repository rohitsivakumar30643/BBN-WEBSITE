import { useState, type FormEvent } from "react";

export type MemberRole =
  | "MEMBER"
  | "WING_LEAD"
  | "TEAM_LEAD"
  | "VICE_PRESIDENT"
  | "PRESIDENT"
  | "ADMIN";

export interface MemberItem {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  idNo: string;
  email: string;
  phoneNumber: string;
  role: MemberRole;
}

const ROLES: MemberRole[] = [
  "MEMBER",
  "WING_LEAD",
  "TEAM_LEAD",
  "VICE_PRESIDENT",
  "PRESIDENT",
  "ADMIN",
];

const INITIAL_MEMBERS: MemberItem[] = [
  {
    id: 1,
    firstName: "Rohit",
    lastName: "Kumar",
    username: "2400030643",
    idNo: "2400030643",
    email: "rohit@example.com",
    phoneNumber: "9876543210",
    role: "ADMIN",
  },
  {
    id: 2,
    firstName: "Susmitha",
    lastName: "Peddineni",
    username: "2400030101",
    idNo: "2400030101",
    email: "susmitha@example.com",
    phoneNumber: "9876543211",
    role: "WING_LEAD",
  },
  {
    id: 3,
    firstName: "Poorna",
    lastName: "Mandavalli",
    username: "2400030102",
    idNo: "2400030102",
    email: "poorna@example.com",
    phoneNumber: "9876543212",
    role: "MEMBER",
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

export default function DashboardMembersPage() {
  const currentRole = (localStorage.getItem("role") || "MEMBER").toUpperCase();
  const isAdmin = currentRole === "ADMIN";
  const canViewPhone = isAdmin;

  const [members, setMembers] = useState<MemberItem[]>(INITIAL_MEMBERS);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    idNo: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "MEMBER" as MemberRole,
  });

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const handleAddMember = (e: FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;

    const cleanId = form.idNo.trim();
    const cleanPhone = form.phoneNumber.replace(/\D/g, "");

    if (cleanId.length > 10) {
      setMessage("ID number must be 10 characters or fewer.");
      return;
    }

    const newMember: MemberItem = {
      id: Date.now(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      username: cleanId,
      idNo: cleanId,
      email: form.email.trim(),
      phoneNumber: cleanPhone,
      role: form.role,
    };

    setMembers((prev) => [newMember, ...prev]);
    setForm({
      firstName: "",
      lastName: "",
      idNo: "",
      email: "",
      phoneNumber: "",
      password: "",
      role: "MEMBER",
    });
    setMessage(`Added ${newMember.firstName} (${newMember.role}).`);
  };

  const handleRoleChange = (id: number, nextRole: MemberRole) => {
    if (!isAdmin) return;
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role: nextRole } : m))
    );
    setMessage(`Updated role to ${nextRole}.`);
  };

  const handleRemoveMember = (id: number) => {
    if (!isAdmin) return;
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setMessage("Member removed.");
  };

  const filteredMembers = members.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.firstName.toLowerCase().includes(q) ||
      m.lastName.toLowerCase().includes(q) ||
      m.idNo.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      (canViewPhone && m.phoneNumber.toLowerCase().includes(q))
    );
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
            Members Management
          </h1>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
            {isAdmin
              ? "Add new members, assign workspace roles, and manage access."
              : "Only ADMIN can add/remove members or assign roles."}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search name, ID, email, role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...fieldStyle, width: "280px" }}
        />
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

      {isAdmin && (
        <form
          onSubmit={handleAddMember}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(160px, 1fr))",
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
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <input
            type="text"
            name="idNo"
            placeholder="ID No (max 10)"
            maxLength={10}
            value={form.idNo}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Phone (10 digits)"
            maxLength={10}
            value={form.phoneNumber}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Initial Password"
            minLength={8}
            value={form.password}
            onChange={handleFieldChange}
            style={fieldStyle}
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleFieldChange}
            style={fieldStyle}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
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
            }}
          >
            + Add Member
          </button>
        </form>
      )}

      <div
        style={{
          overflowX: "auto",
          borderRadius: "14px",
          background: "rgba(15, 23, 42, 0.85)",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                textAlign: "left",
                color: "#94a3b8",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
              }}
            >
              <th style={{ padding: "14px 16px" }}>ID No</th>
              <th style={{ padding: "14px 16px" }}>Name</th>
              <th style={{ padding: "14px 16px" }}>Email</th>
              {canViewPhone && <th style={{ padding: "14px 16px" }}>Phone</th>}
              <th style={{ padding: "14px 16px" }}>Role</th>
              {isAdmin && <th style={{ padding: "14px 16px" }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((m) => (
              <tr
                key={m.id}
                style={{
                  borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
                  fontSize: "14px",
                }}
              >
                <td style={{ padding: "14px 16px", fontWeight: 600 }}>{m.idNo}</td>
                <td style={{ padding: "14px 16px" }}>
                  {m.firstName} {m.lastName}
                </td>
                <td style={{ padding: "14px 16px", color: "#cbd5e1" }}>{m.email}</td>
                {canViewPhone && (
                  <td style={{ padding: "14px 16px", color: "#cbd5e1" }}>
                    {m.phoneNumber}
                  </td>
                )}
                <td style={{ padding: "14px 16px" }}>
                  {isAdmin ? (
                    <select
                      value={m.role}
                      onChange={(e) =>
                        handleRoleChange(m.id, e.target.value as MemberRole)
                      }
                      style={{ ...fieldStyle, width: "auto", padding: "6px 10px" }}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span>{m.role}</span>
                  )}
                </td>
                {isAdmin && (
                  <td style={{ padding: "14px 16px" }}>
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(m.id)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "7px",
                        border: "1px solid rgba(248, 113, 113, 0.45)",
                        background: "rgba(239, 68, 68, 0.14)",
                        color: "#fca5a5",
                        fontWeight: 600,
                        fontSize: "13px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}