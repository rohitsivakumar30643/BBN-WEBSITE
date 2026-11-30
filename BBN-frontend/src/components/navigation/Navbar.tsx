import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "../common/Button";

interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Wings", to: "/wings" },
  { label: "Projects", to: "/projects" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleJoinClick = () => {
    closeMenu();
    navigate("/register");
  };

  return (
    <header className="bbn-navbar">
      <div className="bbn-navbar-container">
        <Link to="/" className="bbn-logo" onClick={closeMenu}>
          <span className="bbn-logo-mark">
            <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
          </span>
          <span className="bbn-logo-text">
            Broad Band
            <span>Networks</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="bbn-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="bbn-nav-actions">
          <Link to="/login" className="bbn-login-link">
            Login
          </Link>

          <Button onClick={handleJoinClick}>Join Us</Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="bbn-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="bbn-mobile-menu">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}

          <Link to="/login" className="bbn-login-link" onClick={closeMenu}>
            Login
          </Link>

          <Button onClick={handleJoinClick}>Join Us</Button>
        </div>
      )}
    </header>
  );
}

export default Navbar;