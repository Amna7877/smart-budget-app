import { useState } from "react";
import { 
  FaHome, 
  FaWallet, 
  FaChartPie, 
  FaCog, 
  FaSignOutAlt,
  FaUser,
  FaCalendarAlt,
  FaChartLine,
  FaQuestionCircle,
  FaCaretDown,
  FaBars,
  FaTimes
} from "react-icons/fa";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [expandedMenus, setExpandedMenus] = useState({
    budget: false,
    reports: false
  });

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaHome />, link: "/dashboard" },
    { 
      id: "budget", 
      label: "Budget", 
      icon: <FaWallet />,
      submenu: [
        { id: "income", label: "Income", link: "#" },
        { id: "expenses", label: "Expenses", link: "#" },
        { id: "categories", label: "Categories", link: "#" }
      ]
    },
    { 
      id: "analytics", 
      label: "Analytics", 
      icon: <FaChartLine />,
      submenu: [
        { id: "reports", label: "Reports", link: "#" },
        { id: "charts", label: "Charts", link: "#" },
        { id: "trends", label: "Trends", link: "#" }
      ]
    },
    { id: "calendar", label: "Calendar", icon: <FaCalendarAlt />, link: "#" },
    { id: "profile", label: "Profile", icon: <FaUser />, link: "#" },
    { id: "settings", label: "Settings", icon: <FaCog />, link: "#" },
    { id: "help", label: "Help Center", icon: <FaQuestionCircle />, link: "#" },
  ];

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId);
    if (menuId === "budget" || menuId === "analytics") {
      setExpandedMenus(prev => ({
        ...prev,
        [menuId]: !prev[menuId]
      }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="logo-pulse"></div>
            <FaWallet className="logo-icon" />
            <h2>SmartBudget</h2>
            <button className="sidebar-close" onClick={toggleSidebar}>
              <FaTimes />
            </button>
          </div>
          
          <div className="user-profile">
            <div className="avatar">
              <FaUser />
            </div>
            <div className="user-info">
              <h4>John Doe</h4>
              <p className="user-email">john@example.com</p>
            </div>
            <div className="user-status">
              <div className="status-indicator active"></div>
              <span>Premium</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav-item ${activeMenu === item.id ? "active" : ""}`}
                  onClick={() => handleMenuClick(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.submenu && (
                    <FaCaretDown className={`nav-arrow ${expandedMenus[item.id] ? "expanded" : ""}`} />
                  )}
                </button>
                
                {/* Submenu */}
                {item.submenu && expandedMenus[item.id] && (
                  <ul className="submenu">
                    {item.submenu.map((subItem) => (
                      <li key={subItem.id}>
                        <a href={subItem.link} className="submenu-item">
                          {subItem.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick Stats */}
        <div className="sidebar-stats">
          <div className="stat-item">
            <div className="stat-label">Monthly Budget</div>
            <div className="stat-value">$2,500</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Spent</div>
            <div className="stat-value">$1,200</div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "48%" }}>
              48%
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;