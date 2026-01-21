import { FaArrowUp, FaArrowDown, FaDollarSign, FaWallet, FaPiggyBank, FaChartLine } from "react-icons/fa";

const StatCard = ({ title, value, change, icon, color, trend = "up" }) => {
  const icons = {
    balance: <FaDollarSign />,
    income: <FaArrowUp />,
    expense: <FaArrowDown />,
    savings: <FaPiggyBank />,
    wallet: <FaWallet />,
    chart: <FaChartLine />
  };

  return (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-header">
        <div className="stat-icon" style={{ backgroundColor: `${color}20` }}>
          {icons[icon] || <FaWallet />}
        </div>
        <div className="stat-trend">
          <span className={`trend-indicator ${trend}`}>
            {trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
            {change}
          </span>
        </div>
      </div>
      
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
      </div>
      
      <div className="stat-footer">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: trend === "up" ? "75%" : "45%",
              backgroundColor: color
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;