import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaWallet, FaBars, FaTimes, FaUser } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "About", path: "/about" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  return (
    <nav 
      className={`navbar navbar-expand-lg fixed-top ${scrolled ? "nav-scrolled" : "nav-transparent"}`}
      style={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.1)" : "none",
        transition: "all 0.3s ease",
        padding: "1rem 0",
        zIndex: "1000"
      }}
    >
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <div className="d-flex align-items-center">
            <div className="logo-icon-wrapper">
              <FaWallet className="logo-icon" />
              <div className="logo-pulse"></div>
            </div>
            <div className="ms-2">
              <span className="logo-text fw-bold">
                Smart<span className="logo-highlight">Budget</span>
              </span>
              <div className="logo-subtext">Financial Freedom</div>
            </div>
          </div>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          style={{ outline: "none" }}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Desktop Navigation */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-center gap-4">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <Link
                  className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    padding: "0.5rem 1rem",
                    fontWeight: "500",
                    color: location.pathname === link.path ? "#4CAF50" : "#555",
                    position: "relative"
                  }}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <div className="nav-indicator"></div>
                  )}
                </Link>
              </li>
            ))}
            
            {/* CTA Buttons */}
            <li className="nav-item">
              <div className="d-flex gap-2">
                <Link to="/auth" className="btn btn-outline-success">
                  <FaUser className="me-2" />
                  Login
                </Link>
                <Link to="/auth" className="btn btn-gradient-primary">
                  Get Started Free
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;