import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  FaWallet, 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaChartLine, 
  FaInfoCircle,
  FaSignInAlt,
  FaArrowRight
} from "react-icons/fa";
import { supabase } from "../lib/supabase";

const Navbar = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/", icon: <FaWallet /> },
    { name: "Features", path: "/features", icon: <FaChartLine /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    ...(user ? [{ name: "Dashboard", path: "/dashboard", icon: <FaChartLine /> }] : []),
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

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

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          style={{ border: "none", outline: "none", boxShadow: "none" }}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Navigation Menu */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item mx-1">
                <Link
                  className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    padding: "0.5rem 1rem",
                    fontWeight: "500",
                    color: location.pathname === link.path ? "#4CAF50" : "#555",
                    position: "relative",
                    borderRadius: "25px",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}
                  onMouseEnter={(e) => {
                    if (location.pathname !== link.path) {
                      e.target.style.backgroundColor = "rgba(76, 175, 80, 0.08)";
                      e.target.style.transform = "translateY(-2px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (location.pathname !== link.path) {
                      e.target.style.backgroundColor = "transparent";
                      e.target.style.transform = "translateY(0)";
                    }
                  }}
                >
                  {link.icon}
                  {link.name}
                  {location.pathname === link.path && (
                    <div className="nav-indicator"></div>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth Buttons */}
          <div className="d-flex align-items-center gap-2">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-success d-flex align-items-center gap-2"
                  onClick={handleLogout}
                  style={{
                    borderRadius: "25px",
                    padding: "0.5rem 1.5rem",
                    borderWidth: "2px"
                  }}
                >
                  <FaUser />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link 
                  to="/auth" 
                  className="btn btn-outline-success d-flex align-items-center gap-2"
                  style={{
                    borderRadius: "25px",
                    padding: "0.5rem 1.5rem",
                    borderWidth: "2px"
                  }}
                >
                  <FaSignInAlt />
                  Login
                </Link>
                <Link 
                  to="/auth" 
                  className="btn btn-gradient-primary d-flex align-items-center gap-2"
                  style={{
                    borderRadius: "25px",
                    padding: "0.6rem 1.8rem",
                    fontWeight: "600",
                    gap: "10px"
                  }}
                >
                  Get Started
                  <FaArrowRight />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;