import { useState } from "react";
import { 
  FaUtensils, 
  FaHome, 
  FaCar, 
  FaShoppingBag,
  FaFilm,
  FaHeartbeat
} from "react-icons/fa";

const BudgetProgress = () => {
  const [categories] = useState([
    { id: 1, name: "Food & Dining", icon: <FaUtensils />, spent: 450, budget: 500, color: "#4CAF50" },
    { id: 2, name: "Housing", icon: <FaHome />, spent: 1200, budget: 1300, color: "#2196F3" },
    { id: 3, name: "Transportation", icon: <FaCar />, spent: 200, budget: 300, color: "#FF5722" },
    { id: 4, name: "Shopping", icon: <FaShoppingBag />, spent: 350, budget: 400, color: "#9C27B0" },
    { id: 5, name: "Entertainment", icon: <FaFilm />, spent: 150, budget: 200, color: "#FF9800" },
    { id: 6, name: "Healthcare", icon: <FaHeartbeat />, spent: 100, budget: 150, color: "#00BCD4" },
  ]);

  return (
    <div className="budget-progress-card">
      <div className="budget-header">
        <h3>Budget Progress</h3>
        <span className="budget-period">This Month</span>
      </div>
      
      <div className="budget-categories">
        {categories.map((category) => {
          const percentage = (category.spent / category.budget) * 100;
          const isOverBudget = percentage > 100;
          
          return (
            <div key={category.id} className="category-item">
              <div className="category-info">
                <div className="category-icon" style={{ color: category.color }}>
                  {category.icon}
                </div>
                <div className="category-details">
                  <div className="category-name">{category.name}</div>
                  <div className="category-amount">
                    ${category.spent} of ${category.budget}
                  </div>
                </div>
                <div className={`category-percentage ${isOverBudget ? "over" : ""}`}>
                  {percentage.toFixed(0)}%
                </div>
              </div>
              
              <div className="progress-bar">
                <div 
                  className={`progress-fill ${isOverBudget ? "over" : ""}`}
                  style={{ 
                    width: `${Math.min(percentage, 100)}%`,
                    backgroundColor: category.color
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="budget-summary">
        <div className="summary-card">
          <div className="summary-label">Total Budget</div>
          <div className="summary-value">$2,850</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Total Spent</div>
          <div className="summary-value">$2,450</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Remaining</div>
          <div className="summary-value remaining">$400</div>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;