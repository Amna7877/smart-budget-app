import { FaInstagram, FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    product: [
      { name: "Dashboard", link: "/dashboard" },
      { name: "Budget Planner", link: "/features" },
      { name: "Expense Tracking", link: "/features" },
      { name: "Income Management", link: "/features" },
      { name: "Reports", link: "/analytics" }
    ],
    company: [
      { name: "About Us", link: "/about" },
      { name: "Careers", link: "#" },
      { name: "Blog", link: "#" },
      { name: "Press", link: "#" },
      { name: "Partners", link: "#" }
    ],
    support: [
      { name: "Help Center", link: "#" },
      { name: "Contact Us", link: "#" },
      { name: "Privacy Policy", link: "#" },
      { name: "Terms of Service", link: "#" },
      { name: "Status", link: "#" }
    ],
    features: [
      { name: "Multi-Currency", link: "/features" },
      { name: "Progress Tracking", link: "/features" },
      { name: "Goal Setting", link: "/features" },
      { name: "Bill Reminders", link: "/features" },
      { name: "Data Export", link: "/features" }
    ]
  };

  const socialLinks = [
    { icon: <FaFacebook />, link: "#", color: "#1877F2" },
    { icon: <FaTwitter />, link: "#", color: "#1DA1F2" },
    { icon: <FaInstagram />, link: "#", color: "#E4405F" },
    { icon: <FaLinkedin />, link: "#", color: "#0A66C2" },
    { icon: <FaGithub />, link: "#", color: "#333" }
  ];

  return (
    <footer className="app-footer">
      {/* Top Section */}
      <div className="footer-top">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 mb-4 mb-lg-0">
              <div className="footer-brand">
                <div className="footer-logo">
                  <span className="logo-icon">💰</span>
                  <div>
                    <h3 className="footer-logo-text">
                      Smart<span className="logo-highlight">Budget</span>
                    </h3>
                    <p className="footer-tagline">
                      Your Personal Finance Assistant
                    </p>
                  </div>
                </div>
                <p className="footer-description">
                  Empowering individuals and families to achieve financial freedom 
                  through smart budgeting and expense tracking.
                </p>
                
                <div className="footer-contact">
                  <div className="contact-item">
                    <FaEnvelope className="me-2" />
                    <span>support@smartbudget.com</span>
                  </div>
                  <div className="contact-item">
                    <FaPhone className="me-2" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="contact-item">
                    <FaMapMarkerAlt className="me-2" />
                    <span>123 Finance Street, NY 10001</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-8">
              <div className="row">
                <div className="col-6 col-md-3 mb-4">
                  <h4 className="footer-heading">Product</h4>
                  <ul className="footer-links">
                    {footerLinks.product.map((item, index) => (
                      <li key={index}>
                        <a href={item.link}>{item.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="col-6 col-md-3 mb-4">
                  <h4 className="footer-heading">Company</h4>
                  <ul className="footer-links">
                    {footerLinks.company.map((item, index) => (
                      <li key={index}>
                        <a href={item.link}>{item.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="col-6 col-md-3 mb-4">
                  <h4 className="footer-heading">Support</h4>
                  <ul className="footer-links">
                    {footerLinks.support.map((item, index) => (
                      <li key={index}>
                        <a href={item.link}>{item.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="col-6 col-md-3 mb-4">
                  <h4 className="footer-heading">Features</h4>
                  <ul className="footer-links">
                    {footerLinks.features.map((item, index) => (
                      <li key={index}>
                        <a href={item.link}>{item.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Middle Section - Newsletter */}
      <div className="footer-newsletter">
        <div className="container">
          <div className="newsletter-card">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-3 mb-lg-0">
                <h4 className="newsletter-title">
                  💌 Stay Updated with Financial Tips
                </h4>
                <p className="newsletter-text">
                  Subscribe to our newsletter for weekly budgeting tips and updates
                </p>
              </div>
              <div className="col-lg-6">
                <form className="newsletter-form">
                  <div className="input-group">
                    <input 
                      type="email" 
                      className="newsletter-input" 
                      placeholder="Enter your email" 
                      required 
                    />
                    <button type="submit" className="newsletter-btn">
                      Subscribe
                    </button>
                  </div>
                  <p className="newsletter-note">
                    By subscribing, you agree to our Privacy Policy
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
              <div className="copyright">
                <p>
                  © {currentYear} SmartBudget. All rights reserved. 
                  Made with <FaHeart className="text-danger" /> for better financial management.
                </p>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="footer-social">
                <div className="social-icons">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index}
                      href={social.link}
                      className="social-icon"
                      style={{ '--icon-color': social.color }}
                      aria-label={`Follow us on ${social.icon.type.name}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                
                <div className="app-stores">
                  <a href="#" className="store-link">
                    <div className="store-badge">
                      <span className="store-icon">📱</span>
                      <div>
                        <div className="store-text">Download on the</div>
                        <div className="store-name">App Store</div>
                      </div>
                    </div>
                  </a>
                  <a href="#" className="store-link">
                    <div className="store-badge">
                      <span className="store-icon">▶️</span>
                      <div>
                        <div className="store-text">Get it on</div>
                        <div className="store-name">Google Play</div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Back to Top */}
      <button 
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑ Back to Top
      </button>
    </footer>
  );
};

export default Footer;