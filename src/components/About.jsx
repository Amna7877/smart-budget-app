import { FaCheckCircle, FaChartLine, FaShieldAlt, FaLock, FaUsers, FaMobileAlt, FaCloud, FaPiggyBank, FaCreditCard, FaBell, FaFileExport } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero text-center mb-5">
          <h2 className="about-main-title">
            Revolutionizing Personal Finance Management
          </h2>
          <p className="about-main-subtitle">
            SmartBudget is more than just an app - it's your personal financial advisor, 
            helping thousands achieve financial freedom through intelligent budgeting.
          </p>
        </div>

        <div className="row align-items-center mb-5">
          {/* Mission & Vision */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="about-mission-card">
              <h3 className="about-title">
                <span className="title-highlight">Our Mission</span>
              </h3>
              <p className="about-description">
                To democratize financial literacy by providing accessible, 
                intelligent tools that empower individuals and families to 
                take control of their finances, reduce stress, and build 
                wealth systematically.
              </p>
              
              <h3 className="about-title mt-4">
                <span className="title-highlight">Our Vision</span>
              </h3>
              <p className="about-description">
                Creating a world where everyone, regardless of income or background, 
                has the tools and knowledge to achieve financial stability and 
                reach their long-term financial goals.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="col-md-6">
            <div className="about-stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <FaUsers />
                </div>
                <div className="stat-number">50,000+</div>
                <div className="stat-label">Active Users</div>
                <div className="stat-desc">Individuals & families achieving their goals</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <FaPiggyBank />
                </div>
                <div className="stat-number">$15M+</div>
                <div className="stat-label">Total Savings</div>
                <div className="stat-desc">Helped users save collectively</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <FaChartLine />
                </div>
                <div className="stat-number">92%</div>
                <div className="stat-label">Success Rate</div>
                <div className="stat-desc">Users who achieve their budget goals</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <FaCreditCard />
                </div>
                <div className="stat-number">4.8/5</div>
                <div className="stat-label">User Rating</div>
                <div className="stat-desc">Based on 5,000+ reviews</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="about-features-section">
          <h3 className="section-title text-center mb-5">
            Why SmartBudget Stands Out
          </h3>
          
          <div className="row g-4">
            {/* Feature 1 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaChartLine />
                </div>
                <h4>Intelligent Budgeting</h4>
                <p>
                  AI-powered insights that analyze your spending patterns and 
                  suggest optimal budgets. Get personalized recommendations 
                  based on your income, expenses, and financial goals.
                </p>
              </div>
            </div>
            
            {/* Feature 2 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaShieldAlt />
                </div>
                <h4>Military-Grade Security</h4>
                <p>
                  256-bit encryption, two-factor authentication, and regular 
                  security audits. Your financial data is encrypted end-to-end 
                  and never shared with third parties.
                </p>
              </div>
            </div>
            
            {/* Feature 3 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaMobileAlt />
                </div>
                <h4>Multi-Platform Access</h4>
                <p>
                  Seamless experience across web, iOS, and Android. Real-time 
                  sync ensures your budget is always up-to-date, no matter 
                  which device you're using.
                </p>
              </div>
            </div>
            
            {/* Feature 4 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaBell />
                </div>
                <h4>Smart Notifications</h4>
                <p>
                  Get alerts for bill due dates, overspending warnings, and 
                  savings milestones. Never miss a payment or exceed your 
                  budget limits again.
                </p>
              </div>
            </div>
            
            {/* Feature 5 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaFileExport />
                </div>
                <h4>Comprehensive Reports</h4>
                <p>
                  Generate detailed financial reports, export to PDF/Excel, 
                  and visualize your financial journey with beautiful charts 
                  and graphs.
                </p>
              </div>
            </div>
            
            {/* Feature 6 */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaCloud />
                </div>
                <h4>Automatic Backups</h4>
                <p>
                  Your data is automatically backed up to secure cloud servers. 
                  Access your financial history anytime, anywhere with 
                  complete peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="about-team-section mt-5">
          <h3 className="section-title text-center mb-5">
            Meet Our Financial Experts
          </h3>
          
          <div className="row g-4">
            <div className="col-md-3">
              <div className="team-card">
                <div className="team-avatar">SR</div>
                <h5>Sara Rodriguez</h5>
                <p className="team-role">CFO & Financial Strategist</p>
                <p className="team-desc">
                  15+ years in wealth management, former VP at Goldman Sachs
                </p>
              </div>
            </div>
            
            <div className="col-md-3">
              <div className="team-card">
                <div className="team-avatar">MJ</div>
                <h5>Michael Johnson</h5>
                <p className="team-role">Head of Product</p>
                <p className="team-desc">
                  Ex-Intuit, specialized in personal finance software for 12 years
                </p>
              </div>
            </div>
            
            <div className="col-md-3">
              <div className="team-card">
                <div className="team-avatar">PC</div>
                <h5>Priya Chen</h5>
                <p className="team-role">Security Lead</p>
                <p className="team-desc">
                  Cybersecurity expert with certifications from MIT and Stanford
                </p>
              </div>
            </div>
            
            <div className="col-md-3">
              <div className="team-card">
                <div className="team-avatar">DT</div>
                <h5>David Thompson</h5>
                <p className="team-role">User Experience Director</p>
                <p className="team-desc">
                  Award-winning designer focused on financial accessibility
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="about-cta text-center mt-5">
          <div className="cta-card">
            <h3>Ready to Transform Your Financial Future?</h3>
            <p>
              Join 50,000+ users who have taken control of their finances with SmartBudget.
            </p>
            <button className="btn btn-gradient-primary btn-lg">
              Start Your Free Trial Today
            </button>
            <p className="cta-note">
              No credit card required • 30-day money back guarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;