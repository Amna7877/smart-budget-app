import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar.jsx";
import DashboardHeader from "../components/DashboardHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import ExpenseChart from "../components/ExpenseChart.jsx";
import RecentTransactions from "../components/RecentTransactions.jsx";
import BudgetProgress from "../components/BudgetProgress.jsx";
import { 
  FaPlus, 
  FaFilter, 
  FaCalendarAlt, 
  FaDownload,
  FaSync
} from "react-icons/fa";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner-large"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="dashboard-main">
        <DashboardHeader toggleSidebar={toggleSidebar} />
        
        {/* Quick Actions Bar */}
        <div className="quick-actions-bar">
          <button className="btn-primary">
            <FaPlus />
            <span>Add Transaction</span>
          </button>
          
          <div className="action-buttons">
            <button className="action-btn">
              <FaFilter />
              <span>Filter</span>
            </button>
            <button className="action-btn">
              <FaCalendarAlt />
              <span>This Month</span>
            </button>
            <button className="action-btn">
              <FaSync />
              <span>Refresh</span>
            </button>
            <button className="action-btn">
              <FaDownload />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatCard 
            title="Total Balance" 
            value="$4,500" 
            change="+12.5%" 
            icon="balance"
            color="#4CAF50"
            trend="up"
          />
          <StatCard 
            title="Monthly Income" 
            value="$2,800" 
            change="+8.2%" 
            icon="income"
            color="#2196F3"
            trend="up"
          />
          <StatCard 
            title="Monthly Expenses" 
            value="$1,200" 
            change="-3.5%" 
            icon="expense"
            color="#FF5722"
            trend="down"
          />
          <StatCard 
            title="Total Savings" 
            value="$2,300" 
            change="+15.3%" 
            icon="savings"
            color="#9C27B0"
            trend="up"
          />
        </div>

        {/* Charts and Transactions */}
        <div className="dashboard-content">
          <div className="chart-section">
            <ExpenseChart />
            <BudgetProgress />
          </div>
          
          <div className="transactions-section">
            <RecentTransactions />
          </div>
        </div>

        {/* Insights Widget */}
        <div className="insights-widget">
          <h3>Budget Insights</h3>
          <div className="insights-grid">
            <div className="insight-card positive">
              <h4>Savings Rate</h4>
              <p className="insight-value">25%</p>
              <p className="insight-text">You're saving more than average</p>
            </div>
            <div className="insight-card warning">
              <h4>Food Spending</h4>
              <p className="insight-value">$450</p>
              <p className="insight-text">15% above budget limit</p>
            </div>
            <div className="insight-card info">
              <h4>Days Left</h4>
              <p className="insight-value">10</p>
              <p className="insight-text">Until next income</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;