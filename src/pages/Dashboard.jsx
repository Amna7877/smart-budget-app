import { useState, useEffect } from "react";
import { 
  FaWallet, FaChartLine, FaUsers, FaCog, FaBell, FaSearch,
  FaHome, FaCreditCard, FaPiggyBank, FaChartBar, FaReceipt,
  FaCogs, FaQuestionCircle, FaSignOutAlt, FaPlus, FaFilter,
  FaCalendarAlt, FaDownload, FaSync, FaEdit, FaUserCircle,
  FaShoppingCart, FaUtensils, FaCar, FaGamepad, FaGraduationCap,
  FaBriefcase, FaUserFriends, FaUser
} from "react-icons/fa";

const Dashboard = ({ user }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("personal");
  const [userData, setUserData] = useState(user || {
    name: "Alyona Kulish",
    email: "alyona@example.com",
    budgetPlan: "personal"
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    window.dispatchEvent(new Event('logout'));
  };

  const handleSaveProfile = () => {
    const updatedUser = { ...userData, budgetPlan: selectedPlan };
    setUserData(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setShowProfileSettings(false);
    window.dispatchEvent(new CustomEvent('authSuccess', { 
      detail: { 
        user: updatedUser,
        message: "Profile updated successfully!" 
      } 
    }));
  };

  const budgetPlans = [
    { id: "personal", name: "Personal", icon: <FaUser />, color: "#4CAF50", desc: "Individual budgeting" },
    { id: "family", name: "Family", icon: <FaUserFriends />, color: "#2196F3", desc: "Family budget management" },
    { id: "business", name: "Business", icon: <FaBriefcase />, color: "#9C27B0", desc: "Business finances" },
    { id: "student", name: "Student", icon: <FaGraduationCap />, color: "#FF9800", desc: "Student budget planning" }
  ];

  const quickActions = [
    { icon: <FaPlus />, label: "Add Transaction", color: "#4CAF50" },
    { icon: <FaFilter />, label: "Filter", color: "#2196F3" },
    { icon: <FaCalendarAlt />, label: "Calendar", color: "#FF9800" },
    { icon: <FaDownload />, label: "Export", color: "#9C27B0" },
    { icon: <FaSync />, label: "Refresh", color: "#00BCD4" },
    { icon: <FaChartLine />, label: "Reports", color: "#673AB7" }
  ];

  const transactions = [
    { id: 1, name: "Pharmacy 911", category: "Healthcare", amount: -100, date: "4 Jun, 2023, 16:42", type: "expense" },
    { id: 2, name: "Apple Music", category: "Entertainment", amount: -67, date: "4 Jun, 2023, 15:30", type: "expense" },
    { id: 3, name: "Salary Deposit", category: "Income", amount: 22020, date: "3 Jun, 2023, 11:03", type: "income" },
    { id: 4, name: "Grocery Store", category: "Food", amount: -2000, date: "2 Jun, 2023, 20:14", type: "expense" },
    { id: 5, name: "Freelance Work", category: "Income", amount: 1600, date: "2 Jun, 2023, 08:55", type: "income" }
  ];

  const budgetCategories = [
    { name: "Food & Dining", spent: 450, limit: 600, color: "#FF9800" },
    { name: "Entertainment", spent: 200, limit: 300, color: "#E91E63" },
    { name: "Shopping", spent: 350, limit: 400, color: "#9C27B0" },
    { name: "Transport", spent: 150, limit: 200, color: "#00BCD4" }
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className={`dashboard-container theme-${userData.budgetPlan}`}>
      {/* Sidebar */}
      <div className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <FaWallet className="sidebar-brand-icon" />
            <h2>SmartBudget</h2>
          </div>
        </div>

        {/* User Profile */}
        <div className="user-profile-card">
          <div className="user-avatar">
            {userData.name?.charAt(0) || "U"}
          </div>
          <div className="user-info">
            <h4>{userData.name}</h4>
            <p>{userData.email}</p>
          </div>
          <div className="user-status">
            <div className="status-dot"></div>
            <span>Online</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="sidebar-nav">
          <div className="nav-section">
            <h3>MAIN MENU</h3>
            <ul className="nav-menu">
              <li className="nav-item">
                <a href="#" className="nav-link active">
                  <FaHome className="nav-icon" />
                  <span>Dashboard</span>
                  <span className="nav-badge">New</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <FaChartLine className="nav-icon" />
                  <span>Analytics</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <FaCreditCard className="nav-icon" />
                  <span>Transactions</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <FaPiggyBank className="nav-icon" />
                  <span>Budgets</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="nav-section">
            <h3>TOOLS</h3>
            <ul className="nav-menu">
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <FaChartBar className="nav-icon" />
                  <span>Reports</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <FaReceipt className="nav-icon" />
                  <span>Bills</span>
                  <span className="nav-badge">3</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link" onClick={() => setShowProfileSettings(true)}>
                  <FaUserCircle className="nav-icon" />
                  <span>Profile Settings</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Budget Stats */}
        <div className="sidebar-stats">
          <div className="stat-item">
            <div className="stat-label">
              <span>Monthly Budget</span>
              <span>$2,500</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '65%', background: `linear-gradient(90deg, ${budgetPlans.find(p => p.id === userData.budgetPlan)?.color}, #2196F3)` }}></div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-label">
              <span>Savings Goal</span>
              <span>75%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '75%', background: `linear-gradient(90deg, ${budgetPlans.find(p => p.id === userData.budgetPlan)?.color}, #2196F3)` }}></div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Toggle */}
      <button className="mobile-nav-toggle" onClick={toggleSidebar}>
        <FaCog />
      </button>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Welcome Header */}
        <div className="welcome-header fade-in">
          <div className="welcome-content">
            <h1>Welcome back, {userData.name?.split(' ')[0] || "User"}! 👋</h1>
            <p className="welcome-text">
              Today your overall efficiency is 150%. Otherwise, there is nothing new!
            </p>
            <div className="welcome-stats">
              <div className="stat-card-small">
                <div className="stat-number">$15,100</div>
                <div className="stat-label-small">Total Balance</div>
              </div>
              <div className="stat-card-small">
                <div className="stat-number">$2,500 / $5,000</div>
                <div className="stat-label-small">Credit Limit</div>
              </div>
              <div className="stat-card-small">
                <div className="stat-number">$7,500 / $10,000</div>
                <div className="stat-label-small">Online Limit</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="stats-grid slide-in-up">
          <div className="stat-card-large balance">
            <div className="stat-header-large">
              <h3 className="stat-title-large">Total Balance</h3>
              <span className="stat-trend up">+12.5%</span>
            </div>
            <div className="stat-value-large">$15,100.75</div>
            <p className="stat-subtitle">Available for spending</p>
            <div className="stat-progress">
              <div className="progress-label">
                <span>Daily limit</span>
                <span>$150 / $500</span>
              </div>
              <div className="progress-bar-large">
                <div className="progress-fill-large" style={{ width: '30%' }}></div>
              </div>
            </div>
          </div>

          <div className="stat-card-large income">
            <div className="stat-header-large">
              <h3 className="stat-title-large">Monthly Income</h3>
              <span className="stat-trend up">+8.2%</span>
            </div>
            <div className="stat-value-large">$200,100.00</div>
            <p className="stat-subtitle">Next payment in 10 days</p>
            <div className="stat-progress">
              <div className="progress-label">
                <span>Received</span>
                <span>100%</span>
              </div>
              <div className="progress-bar-large">
                <div className="progress-fill-large" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>

          <div className="stat-card-large expense">
            <div className="stat-header-large">
              <h3 className="stat-title-large">Monthly Expenses</h3>
              <span className="stat-trend down">-3.5%</span>
            </div>
            <div className="stat-value-large">$150,190.00</div>
            <p className="stat-subtitle">$50,000 under budget</p>
            <div className="stat-progress">
              <div className="progress-label">
                <span>Budget used</span>
                <span>75%</span>
              </div>
              <div className="progress-bar-large">
                <div className="progress-fill-large" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>

          <div className="stat-card-large savings">
            <div className="stat-header-large">
              <h3 className="stat-title-large">Total Savings</h3>
              <span className="stat-trend up">+15.3%</span>
            </div>
            <div className="stat-value-large">$49,910.75</div>
            <p className="stat-subtitle">25% of income saved</p>
            <div className="stat-progress">
              <div className="progress-label">
                <span>Monthly goal</span>
                <span>85%</span>
              </div>
              <div className="progress-bar-large">
                <div className="progress-fill-large" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Analytics Section */}
          <div className="analytics-section">
            <div className="section-header">
              <h2>Spending Analytics</h2>
              <div className="section-actions">
                <select className="filter-select">
                  <option>This Month</option>
                  <option>Last Month</option>
                  <option>Last 3 Months</option>
                </select>
                <button className="btn-download">
                  <FaDownload />
                  <span>Download Report</span>
                </button>
              </div>
            </div>
            
            <div className="chart-container">
              {/* Chart Placeholder - You can add your Chart.js component here */}
              <div style={{ 
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '12px',
                color: 'white',
                fontWeight: '600',
                fontSize: '1.2rem'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div>Income vs Expenses Chart</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Interactive Chart Component</div>
                </div>
              </div>
            </div>
            
            <div className="analytics-summary">
              <div className="summary-item income">
                <div className="summary-label">Total Income</div>
                <div className="summary-value">$200,100</div>
              </div>
              <div className="summary-item expense">
                <div className="summary-label">Total Expense</div>
                <div className="summary-value">$150,190</div>
              </div>
              <div className="summary-item savings">
                <div className="summary-label">Net Savings</div>
                <div className="summary-value">$49,910</div>
              </div>
            </div>
          </div>

          {/* Transactions Section */}
          <div className="transactions-section">
            <div className="transactions-header">
              <h2>Recent Transactions</h2>
              <button className="btn-download">
                <FaDownload />
                <span>Download Report</span>
              </button>
            </div>
            
            <div className="transaction-tabs">
              <button 
                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All
              </button>
              <button 
                className={`tab-btn ${activeTab === 'income' ? 'active' : ''}`}
                onClick={() => setActiveTab('income')}
              >
                Income
              </button>
              <button 
                className={`tab-btn ${activeTab === 'expense' ? 'active' : ''}`}
                onClick={() => setActiveTab('expense')}
              >
                Expense
              </button>
            </div>
            
            <div className="transactions-list">
              {transactions
                .filter(t => activeTab === 'all' || t.type === activeTab)
                .map(transaction => (
                  <div key={transaction.id} className="transaction-item">
                    <div className={`transaction-icon ${transaction.type}`}>
                      {transaction.type === 'income' ? '↑' : '↓'}
                    </div>
                    <div className="transaction-details">
                      <div className="transaction-name">{transaction.name}</div>
                      <div className="transaction-category">{transaction.category}</div>
                    </div>
                    <div className="transaction-info">
                      <div className={`transaction-amount ${transaction.amount > 0 ? 'positive' : 'negative'}`}>
                        {transaction.amount > 0 ? '+' : '-'}${Math.abs(transaction.amount).toLocaleString()}
                      </div>
                      <div className="transaction-date">{transaction.date}</div>
                    </div>
                  </div>
                ))}
            </div>
            
            <div className="transactions-summary">
              <div className="summary-total positive">
                <div className="summary-total-label">Total Income</div>
                <div className="summary-total-value">+$23,620</div>
              </div>
              <div className="summary-total negative">
                <div className="summary-total-label">Total Expense</div>
                <div className="summary-total-value">-$2,167</div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Section */}
        <div className="budget-section">
          <div className="section-header">
            <h2>Budget Overview</h2>
            <button className="btn-download">
              <FaChartLine />
              <span>View Details</span>
            </button>
          </div>
          
          <div className="budget-overview">
            {budgetCategories.map((category, index) => {
              const percentage = (category.spent / category.limit) * 100;
              let status = 'safe';
              if (percentage > 90) status = 'danger';
              else if (percentage > 70) status = 'warning';
              
              return (
                <div key={index} className="budget-progress">
                  <div className="budget-header">
                    <span className="budget-category">{category.name}</span>
                    <span className="budget-amount">${category.spent} / ${category.limit}</span>
                  </div>
                  <div className="budget-bar">
                    <div 
                      className={`budget-fill ${status}`}
                      style={{ 
                        width: `${percentage}%`,
                        background: category.color 
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="budget-stats">
            <div className="stat-box">
              <div className="stat-box-label">Remaining Budget</div>
              <div className="stat-box-value positive">$1,299</div>
            </div>
            <div className="stat-box">
              <div className="stat-box-label">Overspent</div>
              <div className="stat-box-value negative">$50</div>
            </div>
            <div className="stat-box">
              <div className="stat-box-label">Days Left</div>
              <div className="stat-box-value">10</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <button key={index} className="action-btn">
                <div className="action-icon" style={{ color: action.color }}>
                  {action.icon}
                </div>
                <span className="action-label">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Theme Toggle Button */}
        <button className="theme-toggle-btn" onClick={() => setShowProfileSettings(true)}>
          <FaCog />
        </button>
      </div>

      {/* Profile Settings Modal */}
      {showProfileSettings && (
        <div className="profile-settings-modal">
          <div className="profile-settings-content">
            <div className="profile-settings-header">
              <h3>Profile Settings</h3>
              <button className="close-btn" onClick={() => setShowProfileSettings(false)}>×</button>
            </div>
            
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-group">
                <FaUser className="input-icon" />
                <input 
                  type="text" 
                  value={userData.name}
                  onChange={(e) => setUserData({...userData, name: e.target.value})}
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-group">
                <FaUser className="input-icon" />
                <input 
                  type="email" 
                  value={userData.email}
                  onChange={(e) => setUserData({...userData, email: e.target.value})}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Select Budget Plan</label>
              <div className="budget-plan-options">
                {budgetPlans.map(plan => (
                  <div 
                    key={plan.id}
                    className={`budget-plan-option ${selectedPlan === plan.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPlan(plan.id)}
                    style={{ borderColor: selectedPlan === plan.id ? plan.color : '#E0E0E0' }}
                  >
                    <div className="budget-plan-icon" style={{ color: plan.color }}>
                      {plan.icon}
                    </div>
                    <div className="budget-plan-name">{plan.name}</div>
                    <div className="budget-plan-desc">{plan.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
              <button 
                className="btn-download" 
                onClick={handleSaveProfile}
                style={{ flex: 1 }}
              >
                Save Changes
              </button>
              <button 
                className="filter-select" 
                onClick={() => setShowProfileSettings(false)}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;