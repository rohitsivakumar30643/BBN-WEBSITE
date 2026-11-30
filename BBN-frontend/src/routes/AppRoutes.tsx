import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import StudentDashboard from "../pages/student/StudentDashboard";
// Home is currently a JSX module without TypeScript declarations..
import Home from "../pages/Home/Home";
// About is currently a TSX/JSX module without TypeScript declarations.
import About from "../pages/About/About";
import Wings from "../pages/Wings/Wings";
// WingDetails is currently a JSX module without TypeScript declarations.
// @ts-expect-error No declaration file exists for this JavaScript component.
import WingDetails from "../pages/Wings/WingDetails";
import Events from "../pages/Events/Events";
import EventDetails from "../pages/Events/EventDetails";
import Projects from "../pages/Projects/Projects";
// Login is currently a JSX module without TypeScript declarations.
// @ts-expect-error No declaration file exists for this JavaScript component.
import Login from "../pages/Login/Login";
import Register from "../pages/auth/Register";

function Placeholder({ title }: { title: string }) {
  return (
    <div style={{ padding: "60px 24px" }}>
      <p className="page-eyebrow">BBN PLATFORM</p>

      <h1>{title}</h1>

      <p className="page-description">
        This page will be developed as part of the BBN platform.
      </p>
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC WEBSITE ================= */}

        <Route element={<PublicLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/wings"
            element={<Wings />}
          />

          <Route path="/wings/:wingId" element={<WingDetails />} />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/events/:id"
            element={<EventDetails />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="/gallery"
            element={<Placeholder title="Gallery" />}
          />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

        </Route>


        {/* ================= STUDENT ================= */}

        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/profile"
            element={<Placeholder title="Profile" />}
          />

          <Route
            path="/issues"
            element={<Placeholder title="My Issues" />}
          />

          <Route
            path="/issues/:id"
            element={<Placeholder title="Issue Details" />}
          />

        </Route>


        {/* ================= WING ================= */}

        <Route element={<DashboardLayout />}>

          <Route
            path="/wing"
            element={<Placeholder title="Wing Dashboard" />}
          />

          <Route
            path="/wing/events"
            element={<Placeholder title="Manage Events" />}
          />

          <Route
            path="/wing/events/create"
            element={<Placeholder title="Create Event" />}
          />

          <Route
            path="/wing/reports"
            element={<Placeholder title="Event Reports" />}
          />

          <Route
            path="/wing/resources"
            element={<Placeholder title="Event Resources" />}
          />

        </Route>


        {/* ================= ADMIN ================= */}

        <Route element={<DashboardLayout />}>

          <Route
            path="/admin"
            element={<Placeholder title="Admin Dashboard" />}
          />

          <Route
            path="/admin/users"
            element={<Placeholder title="User Management" />}
          />

          <Route
            path="/admin/wings"
            element={<Placeholder title="Wing Management" />}
          />

          <Route
            path="/admin/events"
            element={<Placeholder title="Event Management" />}
          />

          <Route
            path="/admin/issues"
            element={<Placeholder title="Issue Management" />}
          />

        </Route>


        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={<Placeholder title="Page Not Found" />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;