import { Menu, X } from "lucide-react";
import { useState } from "react";
<<<<<<< HEAD
import Button from "../common/Button";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
=======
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
>>>>>>> ff0bc98 (updated pages and registration login)

  return (
    <header className="bbn-navbar">
      <div className="bbn-navbar-container">
<<<<<<< HEAD

        {/* Logo */}
        <a href="/" className="bbn-logo">
          <span className="bbn-logo-mark">BB</span>

=======
        <Link to="/" className="bbn-logo" onClick={closeMenu}>
          <span className="bbn-logo-mark">BB</span>
>>>>>>> ff0bc98 (updated pages and registration login)
          <span className="bbn-logo-text">
            Broad Band
            <span>Networks</span>
          </span>
<<<<<<< HEAD
        </a>

        {/* Desktop Navigation */}
        <nav className="bbn-nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/wings">Wings</a>
          <a href="/events">Events</a>
          <a href="/projects">Projects</a>
          <a href="/gallery">Gallery</a>
=======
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
>>>>>>> ff0bc98 (updated pages and registration login)
        </nav>

        {/* Desktop Actions */}
        <div className="bbn-nav-actions">
<<<<<<< HEAD
          <a href="/login" className="bbn-login-link">
            Login
          </a>

          <Button>
            Join Us
          </Button>
=======
          <Link to="/login" className="bbn-login-link">
            Login
          </Link>

          <Button onClick={handleJoinClick}>Join Us</Button>
>>>>>>> ff0bc98 (updated pages and registration login)
        </div>

        {/* Mobile Menu Button */}
        <button
<<<<<<< HEAD
          className="bbn-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
=======
          type="button"
          className="bbn-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
>>>>>>> ff0bc98 (updated pages and registration login)
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="bbn-mobile-menu">
<<<<<<< HEAD
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/wings">Wings</a>
          <a href="/events">Events</a>
          <a href="/projects">Projects</a>
          <a href="/gallery">Gallery</a>
          <a href="/login">Login</a>
          <Button>Join Us</Button>
=======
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

          <Link to="/login" onClick={closeMenu}>
            Login
          </Link>

          <Button onClick={handleJoinClick}>Join Us</Button>
>>>>>>> ff0bc98 (updated pages and registration login)
        </div>
      )}
    </header>
  );
}

export default Navbar;