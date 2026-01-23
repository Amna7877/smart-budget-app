import { useState } from "react";
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaArrowRight, FaCheck } from "react-icons/fa";

const Login = ({ onLogin, switchToSignup }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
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
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create user data
      const userData = {
        id: Date.now(),
        name: formData.email.split('@')[0],
        email: formData.email,
        avatar: null,
        createdAt: new Date().toISOString()
      };
      
      // Save authentication data
      const authToken = 'smartbudget-login-token-' + Date.now();
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', JSON.stringify({
        ...userData,
        budgetType: 'Personal',
        lastLogin: new Date().toISOString(),
        preferences: {
          currency: 'USD',
          language: 'en',
          notifications: true
        }
      }));
      
      // Save to sessionStorage
      sessionStorage.setItem('authToken', authToken);
      
      // Create success event
      const successEvent = new CustomEvent('authSuccess', { 
        detail: { 
          user: userData,
          message: 'Welcome back! Login successful.',
          type: 'login'
        } 
      });
      window.dispatchEvent(successEvent);
      
      // Call parent callback
      if (onLogin) onLogin();
      
      // Redirect after a short delay
      setTimeout(() => {
        const redirectPath = localStorage.getItem('redirectPath') || '/dashboard';
        localStorage.removeItem('redirectPath');
        window.location.href = redirectPath;
      }, 500);
      
    } catch (error) {
      setErrors({ submit: "Login failed. Please try again." });
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setLoading(true);
    
    // Demo user data
    const demoUser = {
      id: 'demo-user-123',
      name: "Demo User",
      email: "demo@smartbudget.com",
      avatar: null,
      createdAt: new Date().toISOString()
    };
    
    const authToken = 'smartbudget-demo-token-' + Date.now();
    
    // Save to localStorage
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('user', JSON.stringify({
      ...demoUser,
      budgetType: 'Premium',
      lastLogin: new Date().toISOString(),
      preferences: {
        currency: 'USD',
        language: 'en',
        notifications: true,
        theme: 'light'
      },
      stats: {
        totalBalance: 4500,
        monthlyIncome: 2800,
        monthlyExpenses: 1200,
        totalSavings: 2300
      }
    }));
    
    // Save to sessionStorage
    sessionStorage.setItem('authToken', authToken);
    
    // Show success
    const successEvent = new CustomEvent('authSuccess', { 
      detail: { 
        user: demoUser,
        message: 'Demo account loaded successfully!',
        type: 'demo'
      } 
    });
    window.dispatchEvent(successEvent);
    
    // Redirect
    setTimeout(() => {
      const redirectPath = localStorage.getItem('redirectPath') || '/dashboard';
      localStorage.removeItem('redirectPath');
      window.location.href = redirectPath;
    }, 500);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSocialLogin = (provider) => {
    setLoading(true);
    setTimeout(() => {
      const socialUser = {
        id: `${provider}-user-${Date.now()}`,
        name: `${provider} User`,
        email: `user@${provider}.com`,
        avatar: null,
        provider: provider
      };
      
      localStorage.setItem('authToken', `smartbudget-${provider}-token-${Date.now()}`);
      localStorage.setItem('user', JSON.stringify({
        ...socialUser,
        budgetType: 'Personal',
        lastLogin: new Date().toISOString()
      }));
      
      window.dispatchEvent(new CustomEvent('authSuccess', {
        detail: { user: socialUser, type: 'social' }
      }));
      
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 500);
    }, 1000);
  };

  return (
    <div className="auth-form-container">
      <form onSubmit={handleSubmit} className="auth-form">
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
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <div className="form-options">
          <label className="checkbox">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={loading}
            />
            <FaCheck className="check-icon" />
            <span>Remember me</span>
          </label>
          <a href="#" className="forgot-password" onClick={(e) => {
            e.preventDefault();
            alert("Password reset feature coming soon!");
          }}>
            Forgot password?
          </a>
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
          style={{position: 'relative'}}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Logging in...
            </>
          ) : (
            <>
              Login to Dashboard
              <FaArrowRight className="ms-2" />
            </>
          )}
        </button>
      </form>

      <button 
        className="btn-demo" 
        onClick={handleDemoLogin}
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Try Demo Dashboard'}
      </button>

      <div className="divider">
        <span>Or continue with</span>
      </div>

      <div className="social-login">
        <button 
          type="button" 
          className="btn-social google"
          onClick={() => handleSocialLogin('google')}
          disabled={loading}
        >
          <FaGoogle />
          <span>Google</span>
        </button>
        <button 
          type="button" 
          className="btn-social facebook"
          onClick={() => handleSocialLogin('facebook')}
          disabled={loading}
        >
          <FaFacebookF />
          <span>Facebook</span>
        </button>
      </div>

      <div className="auth-switch">
        <p>
          Don't have an account?{" "}
          <button 
            type="button" 
            onClick={switchToSignup}
            disabled={loading}
          >
            Sign up for free
          </button>
        </p>
      </div>

      <div className="auth-benefits">
        <h5>Why Choose SmartBudget?</h5>
        <div className="benefits-grid">
          <div className="benefit-item">
            <FaCheck />
            <span>Free to get started</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>No credit card required</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>30-day free trial</span>
          </div>
          <div className="benefit-item">
            <FaCheck />
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;