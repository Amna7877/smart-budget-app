import { FaChartPie, FaUsers, FaSave, FaBell, FaMobileAlt, FaLock, FaCloud, FaChartLine, FaReceipt, FaCreditCard, FaShieldAlt, FaSyncAlt } from "react-icons/fa";
import { IoAnalytics } from "react-icons/io5";
import { GiMoneyStack } from "react-icons/gi";

const Features = () => {
  const features = [
    {
      icon: <FaChartPie size={40} />,
      title: "Smart Expense Tracking",
      description: "Automatically categorize expenses with AI-powered recognition. Get real-time insights into your spending patterns with interactive charts and visual analytics.",
      subFeatures: ["AI Categorization", "Real-time Updates", "Visual Analytics", "Spending Patterns"]
    },
    {
      icon: <GiMoneyStack size={40} />,
      title: "Budget Planning",
      description: "Create custom budgets for different categories. Set monthly limits and receive intelligent alerts when you're approaching your spending thresholds.",
      subFeatures: ["Custom Categories", "Monthly Limits", "Smart Alerts", "Flexible Planning"]
    },
    {
      icon: <FaUsers size={40} />,
      title: "Family & Team Budgeting",
      description: "Perfect for couples, families, or roommates. Share budgets, track shared expenses, and collaborate on financial goals together in real-time.",
      subFeatures: ["Multi-user Access", "Shared Expenses", "Collaborative Goals", "Permission Controls"]
    },
    {
      icon: <IoAnalytics size={40} />,
      title: "Advanced Analytics",
      description: "Deep dive into your financial data with comprehensive reports. Identify trends, forecast future expenses, and make data-driven financial decisions.",
      subFeatures: ["Trend Analysis", "Forecasting", "Custom Reports", "Data Export"]
    },
    {
      icon: <FaSave size={40} />,
      title: "Goal-Based Savings",
      description: "Set specific financial goals and track your progress. Automatically allocate funds towards goals and watch your savings grow with visual progress trackers.",
      subFeatures: ["Goal Setting", "Auto-allocation", "Progress Tracking", "Milestone Celebrations"]
    },
    {
      icon: <FaBell size={40} />,
      title: "Smart Notifications",
      description: "Never miss a bill or overspend again. Receive timely alerts for upcoming payments, budget breaches, and unusual spending activities.",
      subFeatures: ["Bill Reminders", "Budget Alerts", "Fraud Detection", "Custom Notifications"]
    },
    {
      icon: <FaMobileAlt size={40} />,
      title: "Mobile-First Experience",
      description: "Manage your finances on the go with our intuitive mobile app. All features available across devices with seamless sync between platforms.",
      subFeatures: ["iOS & Android", "Offline Mode", "Biometric Login", "Instant Sync"]
    },
    {
      icon: <FaLock size={40} />,
      title: "Bank-Level Security",
      description: "Your financial data is protected with enterprise-grade security. End-to-end encryption, 2FA, and regular security audits ensure your information stays safe.",
      subFeatures: ["End-to-end Encryption", "Two-Factor Auth", "Regular Audits", "Privacy Controls"]
    },
    {
      icon: <FaCloud size={40} />,
      title: "Cloud Sync & Backup",
      description: "Access your budget from anywhere. Automatic cloud backups ensure your data is always safe and accessible across all your devices.",
      subFeatures: ["Cross-device Sync", "Auto Backup", "Version History", "Easy Migration"]
    },
    {
      icon: <FaChartLine size={40} />,
      title: "Investment Tracking",
      description: "Monitor your investments alongside your budget. Track portfolio performance, dividend income, and investment expenses in one unified dashboard.",
      subFeatures: ["Portfolio Tracking", "Performance Analytics", "Dividend Tracking", "ROI Calculator"]
    },
    {
      icon: <FaReceipt size={40} />,
      title: "Receipt Scanning",
      description: "Simply snap a photo of your receipts. Our OCR technology automatically extracts and categorizes expense details, eliminating manual entry.",
      subFeatures: ["OCR Technology", "Auto-categorization", "Digital Archive", "Tax-ready Reports"]
    },
    {
      icon: <FaCreditCard size={40} />,
      title: "Credit Score Monitoring",
      description: "Keep track of your credit health with integrated monitoring. Get tips to improve your score and alerts for any significant changes.",
      subFeatures: ["Score Tracking", "Improvement Tips", "Change Alerts", "Credit Report Analysis"]
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Debt Management",
      description: "Create personalized debt payoff plans. Visualize your progress, calculate interest savings, and get strategies to become debt-free faster.",
      subFeatures: ["Payoff Plans", "Interest Calculator", "Progress Visualizer", "Strategy Advisor"]
    },
    {
      icon: <FaSyncAlt size={40} />,
      title: "Auto-Import & Bank Sync",
      description: "Connect your bank accounts for automatic transaction imports. Supports thousands of banks with secure, read-only access to your transactions.",
      subFeatures: ["Bank Integration", "Auto-categorization", "Transaction Rules", "Manual Override"]
    }
  ];

  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="text-center mb-6">
          <h2 className="section-title display-4 fw-bold mb-3">
            Powerful Features for <span className="text-gradient-white">Smart Budgeting</span>
          </h2>
          <p className="section-subtitle lead text-muted mb-4">
            Everything you need to take control of your finances, all in one place
          </p>
          <div className="d-flex justify-content-center align-items-center gap-3 mb-4">
            <span className="badge bg-primary-subtle text-primary fs-6 fw-normal">
              🏆 Award-Winning Design
            </span>
            <span className="badge bg-success-subtle text-success fs-6 fw-normal">
              ⚡ Real-time Updates
            </span>
            <span className="badge bg-info-subtle text-info fs-6 fw-normal">
              🔒 Bank-level Security
            </span>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12">
            <div className="feature-categories d-flex justify-content-center flex-wrap gap-2 mb-5">
              <button className="btn btn-outline-primary active">All Features</button>
              <button className="btn btn-outline-primary">Expense Tracking</button>
              <button className="btn btn-outline-primary">Budget Planning</button>
              <button className="btn btn-outline-primary">Savings & Goals</button>
              <button className="btn btn-outline-primary">Security & Sync</button>
              <button className="btn btn-outline-primary">Advanced Tools</button>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={index}>
              <div className="feature-card h-100">
                <div className="feature-icon-wrapper mb-4">
                  <div className="feature-icon-inner">
                    {feature.icon}
                  </div>
                  <span className="feature-badge">{index + 1}</span>
                </div>
                <h5 className="fw-bold mb-3">{feature.title}</h5>
                <p className="text-muted mb-4">{feature.description}</p>
                
                <div className="feature-subfeatures mb-3">
                  {feature.subFeatures.map((sub, idx) => (
                    <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                      {sub}
                    </span>
                  ))}
                </div>
                
                <div className="feature-actions mt-auto">
                  <button className="btn btn-sm btn-outline-primary w-100">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-6">
          <div className="col-12">
            <div className="feature-comparison p-5 rounded-4 bg-white shadow-lg">
              <h3 className="text-center mb-5 fw-bold text-dark">Compare Features</h3>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th className="text-center">Basic</th>
                      <th className="text-center">Pro</th>
                      <th className="text-center">Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Expense Tracking</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✓✓</td>
                      <td className="text-center">✓✓✓</td>
                    </tr>
                    <tr>
                      <td>AI Categorization</td>
                      <td className="text-center">Limited</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✓ Advanced</td>
                    </tr>
                    <tr>
                      <td>Multi-user Budgeting</td>
                      <td className="text-center">-</td>
                      <td className="text-center">✓ (2 users)</td>
                      <td className="text-center">✓ (Unlimited)</td>
                    </tr>
                    <tr>
                      <td>Investment Tracking</td>
                      <td className="text-center">-</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✓ Advanced</td>
                    </tr>
                    <tr>
                      <td>Receipt Scanning</td>
                      <td className="text-center">10/month</td>
                      <td className="text-center">Unlimited</td>
                      <td className="text-center">Unlimited + OCR</td>
                    </tr>
                    <tr>
                      <td>Bank Connections</td>
                      <td className="text-center">2</td>
                      <td className="text-center">5</td>
                      <td className="text-center">Unlimited</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-6">
          <div className="col-12 text-center">
            <div className="p-5 rounded-4 bg-gradient-primary text-white">
              <h3 className="mb-3 text-white">Ready to Transform Your Financial Life?</h3>
              <p className="mb-4 opacity-90">
                Join 100,000+ users who have taken control of their finances with SmartBudget
              </p>
              <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-light btn-lg px-4">
                  Start Free Trial
                </button>
                <button className="btn btn-outline-light btn-lg px-4">
                  See All Features
                </button>
              </div>
              <p className="mt-3 small opacity-75">
                No credit card required • 30-day free trial • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;