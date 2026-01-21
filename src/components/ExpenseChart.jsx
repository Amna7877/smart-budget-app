import { useState } from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  BarChart,
  Bar
} from "recharts";
import { FaChartLine, FaChartBar } from "react-icons/fa";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-month">{label}</p>
        <p className="tooltip-income">
          Income: <span>${payload[0].value}</span>
        </p>
        <p className="tooltip-expense">
          Expense: <span>${payload[1].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

const ExpenseChart = () => {
  const [chartType, setChartType] = useState("line");

  const data = [
    { month: "Jan", income: 3200, expense: 1800 },
    { month: "Feb", income: 3400, expense: 2100 },
    { month: "Mar", income: 3100, expense: 1600 },
    { month: "Apr", income: 3500, expense: 1900 },
    { month: "May", income: 3800, expense: 2200 },
    { month: "Jun", income: 4200, expense: 2400 },
  ];

  const categoryData = [
    { name: "Food", value: 450, fill: "#4CAF50" },
    { name: "Housing", value: 1200, fill: "#2196F3" },
    { name: "Transport", value: 200, fill: "#FF5722" },
    { name: "Shopping", value: 350, fill: "#9C27B0" },
    { name: "Entertainment", value: 150, fill: "#FF9800" },
  ];

  return (
    <div className="expense-chart-card">
      <div className="chart-header">
        <h3>Financial Overview</h3>
        <div className="chart-controls">
          <button 
            className={`chart-btn ${chartType === "line" ? "active" : ""}`}
            onClick={() => setChartType("line")}
          >
            <FaChartLine />
            Line
          </button>
          <button 
            className={`chart-btn ${chartType === "bar" ? "active" : ""}`}
            onClick={() => setChartType("bar")}
          >
            <FaChartBar />
            Bar
          </button>
        </div>
      </div>

      {chartType === "line" ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              stroke="#666"
              tick={{ fill: '#666' }}
            />
            <YAxis 
              stroke="#666"
              tick={{ fill: '#666' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="income" 
              stroke="#4CAF50" 
              strokeWidth={3}
              dot={{ stroke: '#4CAF50', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="expense" 
              stroke="#FF5722" 
              strokeWidth={3}
              dot={{ stroke: '#FF5722', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              stroke="#666"
              tick={{ fill: '#666' }}
            />
            <YAxis 
              stroke="#666"
              tick={{ fill: '#666' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              formatter={(value) => [`$${value}`, 'Amount']}
              labelFormatter={(label) => `Category: ${label}`}
            />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}

      <div className="chart-summary">
        <div className="summary-item">
          <div className="summary-label">Avg. Monthly Income</div>
          <div className="summary-value income">$3,533</div>
        </div>
        <div className="summary-item">
          <div className="summary-label">Avg. Monthly Expense</div>
          <div className="summary-value expense">$2,000</div>
        </div>
        <div className="summary-item">
          <div className="summary-label">Monthly Savings</div>
          <div className="summary-value savings">$1,533</div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseChart;