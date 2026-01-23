import { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaCheck, FaArrowRight } from "react-icons/fa";

const SignUp = ({ onSignup, switchToLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
    budgetType: "Personal",
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const calculatePasswordStrength = (password) => {
    if (password.length === 0) return "";
    if (password.length < 6) return "weak";
    if (password.length < 10) return "medium";
    if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
      return "strong";
    }
    return "medium";
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    } else if (passwordStrength === "weak") {
      newErrors.password = "Password is too weak";
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    if (!formData.terms) {
      newErrors.terms = "You must accept the terms and conditions";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create user data
      const userData = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        avatar: null,
        createdAt: new Date().toISOString(),
        budgetType: formData.budgetType
      };
      
      // Save authentication data
      const authToken = 'smartbudget-signup-token-' + Date.now();
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', JSON.stringify({
        ...userData,
        lastLogin: new Date().toISOString(),
        preferences: {
          currency: 'USD',
          language: 'en',
          notifications: true,
          theme: 'light'
        },
        stats: {
          totalBalance: 0,
          monthlyIncome: 0,
          monthlyExpenses: 0,
          totalSavings: 0
        }
      }));
      
      // Save to sessionStorage
      sessionStorage.setItem('authToken', authToken);
      
      // Show success
      const successEvent = new CustomEvent('authSuccess', { 
        detail: { 
          user: userData,
          message: 'Account created successfully! Welcome to SmartBudget.',
          type: 'signup'
        } 
      });
      window.dispatchEvent(successEvent);
      
      // Call parent callback
      if (onSignup) onSignup();
      
      // Redirect
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
      
    } catch (error) {
      setErrors({ submit: "Signup failed. Please try again." });
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    
    // Calculate password strength
    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(value));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <div className="auth-form-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <div className={`input-group ${errors.name ? "error" : ""}`}>
            <FaUser className="input-icon" />
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              className="form-control"
            />
          </div>
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <div className={`input-group ${errors.email ? "error" : ""}`}>
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              className="form-control"
            />
          </div>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <div className={`input-group ${errors.password ? "error" : ""}`}>
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              className="form-control"
            />
            <button 
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          
          {formData.password && (
            <div className="password-strength">
              <div className="strength-info">
                <span>Password strength:</span>
                <span className={`strength-${passwordStrength}`}>
                  {passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1)}
                </span>
              </div>
              <div className="strength-bar">
                <div className={`strength-fill strength-${passwordStrength}`} 
                  style={{width: passwordStrength === 'weak' ? '33%' : passwordStrength === 'medium' ? '66%' : '100%'}}>
                </div>
              </div>
            </div>
          )}
          
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <div className="form-group">
          <div className={`input-group ${errors.confirmPassword ? "error" : ""}`}>
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
              className="form-control"
            />
          </div>
          {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
        </div>

        <div className="form-group">
          <div className="select-group">
            <label className="form-label">Budget Type</label>
            <select
              name="budgetType"
              value={formData.budgetType}
              onChange={handleChange}
              disabled={loading}
              className="auth-select"
            >
              <option value="Personal">Personal Budget</option>
              <option value="Family">Family Budget</option>
              <option value="Business">Business Budget</option>
              <option value="Student">Student Budget</option>
            </select>
          </div>
        </div>

        <div className="checkbox-group">
          <label className={`checkbox ${errors.terms ? "error" : ""}`}>
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              disabled={loading}
            />
            <FaCheck className="check-icon" />
            <span>
              I agree to the{" "}
              <a href="#" className="terms-link" onClick={(e) => {
                e.preventDefault();
                alert("Terms and conditions will be shown here.");
              }}>
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="terms-link" onClick={(e) => {
                e.preventDefault();
                alert("Privacy policy will be shown here.");
              }}>
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.terms && <span className="error-message">{errors.terms}</span>}
        </div>

        {errors.submit && (
          <div className="alert alert-danger" style={{
            background: '#f8d7da',
            color: '#721c24',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '15px',
            fontSize: '0.9rem'
          }}>
            {errors.submit}
          </div>
        )}

        <button
          type="submit"
          className="btn-submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Creating account...
            </>
          ) : (
            <>
              Create Account
              <FaArrowRight className="ms-2" />
            </>
          )}
        </button>
      </form>

      <div className="divider">
        <span>Already have an account?</span>
      </div>

      <div className="auth-switch">
        <p>
          Back to{" "}
          <button type="button" onClick={switchToLogin} disabled={loading}>
            Login
          </button>
        </p>
      </div>

      <div className="auth-benefits">
        <h5>What you get with SmartBudget:</h5>
        <div className="benefits-grid">
          <div className="benefit-item">
            <FaCheck />
            <span>Free 30-day trial</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>No credit card required</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>Cancel anytime</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>All premium features</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>24/7 support</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>Bank-level security</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;