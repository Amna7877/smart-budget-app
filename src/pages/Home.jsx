import { Link } from "react-router-dom";
import { FaArrowRight, FaChartLine, FaShieldAlt, FaMobileAlt, FaSync, FaRocket } from "react-icons/fa";

const Home = () => {
  const features = [
    {
      icon: <FaChartLine />,
      title: "Smart Analytics",
      desc: "Get detailed insights into your spending patterns with beautiful charts"
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure & Private",
      desc: "Your financial data is encrypted and never shared with third parties"
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Friendly",
      desc: "Access your budget anytime, anywhere on any device"
    },
    {
      icon: <FaSync />,
      title: "Real-time Sync",
      desc: "Your data syncs instantly across all your devices"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-80">
            <div className="col-lg-6">
              <div className="hero-content">
                <div className="hero-badge">
                  <FaRocket className="me-2" />
                  <span>Smart Financial Management</span>
                </div>
                
                <h1 className="hero-title">
                  Take Control of Your 
                  <span className="gradient-text"> Finances</span>
                  <br />
                  <span className="typing-text">Like Never Before</span>
                </h1>
                
                <p className="hero-description">
                  SmartBudget helps you track expenses, plan savings, and achieve 
                  financial goals with intuitive tools and powerful analytics. 
                  Start your journey to financial freedom today.
                </p>
                
                <div className="hero-buttons d-flex flex-wrap gap-3">
                  <Link to="/auth" className="btn-hero-primary">
                    <span>Start Free Trial</span>
                    <FaArrowRight className="ms-2" />
                  </Link>
                  <Link to="/features" className="btn-hero-secondary">
                    <span>View Features</span>
                  </Link>
                </div>
                
                <div className="hero-stats mt-5">
                  <div className="stat-item">
                    <h3 className="stat-number">10,000+</h3>
                    <p className="stat-label">Active Users</p>
                  </div>
                  <div className="stat-item">
                    <h3 className="stat-number">$5M+</h3>
                    <p className="stat-label">Saved</p>
                  </div>
                  <div className="stat-item">
                    <h3 className="stat-number">4.9★</h3>
                    <p className="stat-label">Rating</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="hero-image-container">
                <div className="hero-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Budget Dashboard"
                    className="hero-image"
                  />
                  <div className="floating-card card-1">
                    <div className="floating-card-content">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="badge bg-success">Income</span>
                        <span className="text-success fw-bold">+$2,500</span>
                      </div>
                      <p className="mb-0">Monthly Salary</p>
                    </div>
                  </div>
                  <div className="floating-card card-2">
                    <div className="floating-card-content">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="badge bg-danger">Expense</span>
                        <span className="text-danger fw-bold">-$800</span>
                      </div>
                      <p className="mb-0">Groceries</p>
                    </div>
                  </div>
                  <div className="floating-card card-3">
                    <div className="floating-card-content">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="badge bg-primary">Savings</span>
                        <span className="text-primary fw-bold">$1,700</span>
                      </div>
                      <p className="mb-0">This Month</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Why Choose SmartBudget?</h2>
            <p className="section-subtitle">
              Everything you need to manage your finances effectively
            </p>
          </div>
          
          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="feature-card-preview">
                  <div className="feature-icon-wrapper">
                    {feature.icon}
                  </div>
                  <h5>{feature.title}</h5>
                  <p>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h2>Ready to Transform Your Finances?</h2>
                <p>Join thousands of users who have achieved their financial goals with SmartBudget</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link to="/auth" className="btn-cta">
                  Get Started Free
                  <FaArrowRight className="ms-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;