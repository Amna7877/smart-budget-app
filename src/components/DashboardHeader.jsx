// src/components/DashboardHeader.jsx
import { useState } from "react";
import { 
  FaSearch, 
  FaBell, 
  FaCog, 
  FaQuestionCircle,
  FaBars,
  FaSun,
  FaMoon,
  FaUserCircle,
  FaEnvelope,
  FaCalendarCheck,
  FaSignOutAlt
} from "react-icons/fa";

const DashboardHeader = ({ toggleSidebar }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Your budget is 80% used", time: "2 min ago", read: false },
    { id: 2, text: "Bill payment due tomorrow", time: "1 hour ago", read: false },
    { id: 3, text: "New feature available", time: "2 hours ago", read: true },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "John Doe",
    email: "john@example.com",
    budgetType: "Personal"
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <FaBars />
        </button>
        
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search transactions, reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="theme-toggle" onClick={toggleDarkMode}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <div className="notifications-wrapper">
          <button 
            className="notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FaBell />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notifications-header">
                <h4>Notifications</h4>
                <button className="mark-all-read">
                  Mark all as read
                </button>
              </div>
              
              <div className="notifications-list">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${notification.read ? "read" : "unread"}`}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div className="notification-icon">
                      <FaBell />
                    </div>
                    <div className="notification-content">
                      <p>{notification.text}</p>
                      <span className="notification-time">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <a href="#" className="view-all">View all notifications</a>
            </div>
          )}
        </div>

        <div className="quick-actions">
          <button className="action-btn">
            <FaCalendarCheck />
            <span>Schedule</span>
          </button>
          <button className="action-btn">
            <FaQuestionCircle />
            <span>Help</span>
          </button>
          <button className="action-btn">
            <FaCog />
            <span>Settings</span>
          </button>
        </div>

        <div className="profile-wrapper">
          <button 
            className="profile-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar">
              <FaUserCircle />
            </div>
            <div className="profile-info">
              <span className="profile-name">{user.name}</span>
              <span className="profile-type">{user.budgetType}</span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="avatar-large">
                  <FaUserCircle />
                </div>
                <div>
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                </div>
              </div>
              
              <div className="profile-menu">
                <a href="#" className="menu-item">
                  <FaUserCircle />
                  <span>My Profile</span>
                </a>
                <a href="#" className="menu-item">
                  <FaEnvelope />
                  <span>Messages</span>
                </a>
                <a href="#" className="menu-item">
                  <FaCog />
                  <span>Account Settings</span>
                </a>
                
                <div className="menu-divider"></div>
                
                <button className="menu-item logout" onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}>
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;