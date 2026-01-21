// src/components/TransactionList.jsx
import { useEffect, useState, useCallback } from "react";
import { 
  FaUtensils, 
  FaHome, 
  FaCar, 
  FaShoppingCart, 
  FaMedicalSymbol, 
  FaGraduationCap, 
  FaGamepad,
  FaEdit,
  FaTrash,
  FaMoneyBillWave,
  FaCreditCard,
  FaPiggyBank,
  FaGift
} from "react-icons/fa";

const categoryIcons = {
  food: { icon: <FaUtensils />, color: "#EF4444", label: "Food & Dining" },
  rent: { icon: <FaHome />, color: "#3B82F6", label: "Rent & Mortgage" },
  transport: { icon: <FaCar />, color: "#F59E0B", label: "Transportation" },
  shopping: { icon: <FaShoppingCart />, color: "#8B5CF6", label: "Shopping" },
  healthcare: { icon: <FaMedicalSymbol />, color: "#10B981", label: "Healthcare" },
  education: { icon: <FaGraduationCap />, color: "#6366F1", label: "Education" },
  entertainment: { icon: <FaGamepad />, color: "#EC4899", label: "Entertainment" },
  utilities: { icon: "💡", color: "#F97316", label: "Utilities" },
  other: { icon: "📊", color: "#6B7280", label: "Other" },
  salary: { icon: "💰", color: "#22C55E", label: "Salary" },
  freelance: { icon: "💼", color: "#14B8A6", label: "Freelance" },
  investment: { icon: "📈", color: "#8B5CF6", label: "Investment" },
  gift: { icon: <FaGift />, color: "#EC4899", label: "Gift" }
};

const TransactionList = () => {
  const [transactionsList, setTransactionsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      
      // Demo data for now
      const demoTransactions = getDemoTransactions();
      setTransactionsList(demoTransactions);
      
    } catch (err) {
      console.error("Error:", err);
      setTransactionsList(getDemoTransactions());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const getDemoTransactions = () => {
    const demoCategories = ['food', 'rent', 'transport', 'shopping', 'salary', 'freelance'];
    const demoDescriptions = [
      'Groceries',
      'Rent Payment',
      'Uber Ride',
      'Amazon Purchase',
      'Monthly Salary',
      'Freelance Project',
      'Restaurant Dinner',
      'Netflix Subscription'
    ];
    
    return Array.from({ length: 6 }, (_, i) => ({
      id: `demo-${i}`,
      description: demoDescriptions[i % demoDescriptions.length],
      amount: (Math.random() * 500 + 50).toFixed(2),
      type: i < 3 ? 'expense' : 'income',
      category: demoCategories[i % demoCategories.length],
      created_at: new Date(Date.now() - i * 86400000).toISOString()
    }));
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    
    try {
      setTransactionsList(prev => prev.filter(t => t.id !== id));
    } catch {
      alert("Failed to delete transaction");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return parseFloat(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  if (loading) {
    return (
      <div className="transaction-card">
        <div className="chart-header">
          <h3 className="chart-title">Recent Transactions</h3>
          <button className="btn btn-outline">See All</button>
        </div>
        <div className="loading-state">
          <div className="spinner-small"></div>
          <p>Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-card">
      <div className="chart-header">
        <div className="header-left">
          <h3 className="chart-title">Recent Transactions</h3>
          <span className="transaction-count">
            {transactionsList.length} transactions
          </span>
        </div>
        <div className="header-right">
          <button className="btn btn-outline" onClick={fetchTransactions}>
            Refresh
          </button>
          <button className="btn btn-primary">
            Add New
          </button>
        </div>
      </div>
      
      <div className="transaction-list">
        {transactionsList.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h4>No transactions yet</h4>
            <p>Add your first transaction to get started!</p>
          </div>
        ) : (
          transactionsList.map((transaction, index) => {
            const category = transaction.category || 'other';
            const categoryInfo = categoryIcons[category] || categoryIcons.other;
            const isExpense = transaction.type === 'expense';
            
            return (
              <div
                key={transaction.id}
                className="transaction-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="transaction-icon-wrapper"
                  style={{ 
                    background: `linear-gradient(135deg, ${categoryInfo.color}30, ${categoryInfo.color}10)`,
                    borderColor: categoryInfo.color
                  }}
                >
                  <div 
                    className="transaction-icon"
                    style={{ color: categoryInfo.color }}
                  >
                    {categoryInfo.icon}
                  </div>
                </div>
                
                <div className="transaction-details">
                  <div className="transaction-info">
                    <div className="transaction-title">
                      {transaction.description}
                    </div>
                    <div className="transaction-meta">
                      <span 
                        className="transaction-category"
                        style={{ 
                          backgroundColor: `${categoryInfo.color}20`,
                          color: categoryInfo.color
                        }}
                      >
                        {categoryInfo.label}
                      </span>
                      <span className="transaction-date">
                        {formatDate(transaction.created_at)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="transaction-amount-section">
                    <div 
                      className={`transaction-amount ${transaction.type}`}
                      style={{ 
                        color: isExpense ? '#EF4444' : '#22C55E'
                      }}
                    >
                      {isExpense ? '-' : '+'}${formatAmount(transaction.amount)}
                    </div>
                    <div className="transaction-type-badge">
                      {isExpense ? 'Expense' : 'Income'}
                    </div>
                  </div>
                </div>
                
                <div className="transaction-actions">
                  <button 
                    className="btn-action edit-btn"
                    title="Edit transaction"
                    onClick={() => console.log('Edit:', transaction.id)}
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className="btn-action delete-btn"
                    title="Delete transaction"
                    onClick={() => deleteTransaction(transaction.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      
      {transactionsList.length > 0 && (
        <div className="transaction-footer">
          <button className="btn-view-all">
            View All Transactions →
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionList;