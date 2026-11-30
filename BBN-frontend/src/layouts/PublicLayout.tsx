<<<<<<< HEAD
import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";

function PublicLayout() {
=======
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";
import "./PublicLayout.css";

function PublicLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

>>>>>>> ff0bc98 (updated pages and registration login)
  return (
    <div className="public-layout">
      <Navbar />

      <main className="public-content">
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;