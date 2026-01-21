import { useState } from "react";
import { 
  FaShoppingCart, 
  FaHome, 
  FaCar, 
  FaUtensils, 
  FaEllipsisH,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

const RecentTransactions = () => {
  const [transactions] = useState([
    { id: 1, name: "Grocery Store", category: "Food", amount: 85.50, type: "expense", date: "Today", icon: <FaShoppingCart /> },
    { id: 2, name: "Salary", category: "Income", amount: 2500.00, type: "income", date: "Yesterday", icon: <FaArrowUp /> },
    { id: 3, name: "Rent Payment", category: "Housing", amount: 1200.00, type: "expense", date: "2 days ago", icon: <FaHome /> },
    { id: 4, name: "Fuel", category: "Transport", amount: 65.25, type: "expense", date: "3 days ago", icon: <FaCar /> },
    { id: 5, name: "Restaurant", category: "Food", amount: 45.80, type: "expense", date: "4 days ago", icon: <FaUtensils /> },
  ]);

  return (
    <div className="transactions-card">
      <div className="transactions-header">
        <h3>Recent Transactions</h3>
        <button className="view-all-btn">View All</button>
      </div>
      
      <div className="transactions-list">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-item">
            <div className="transaction-icon">
              {transaction.icon}
            </div>
            
            <div className="transaction-info">
              <div className="transaction-name">{transaction.name}</div>
              <div className="transaction-category">{transaction.category}</div>
            </div>
            
            <div className="transaction-details">
              <div className={`transaction-amount ${transaction.type}`}>
                {transaction.type === "expense" ? "-" : "+"}${transaction.amount.toFixed(2)}
              </div>
              <div className="transaction-date">{transaction.date}</div>
            </div>
            
            <button className="transaction-menu">
              <FaEllipsisH />
            </button>
          </div>
        ))}
      </div>
      
      <div className="transactions-summary">
        <div className="summary-item">
          <div className="summary-label">Total Income</div>
          <div className="summary-value income">+$2,500.00</div>
        </div>
        <div className="summary-item">
          <div className="summary-label">Total Expenses</div>
          <div className="summary-value expense">-$1,396.55</div>
        </div>
      </div>
    </div>
  );
};

export default RecentTransactions;