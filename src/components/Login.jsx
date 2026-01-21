import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaGoogle, 
  FaFacebook, 
  FaCheckCircle,
  FaShieldAlt,
  FaBolt,
  FaMobileAlt,
  FaChartLine,
  FaArrowRight
} from "react-icons/fa";

const Login = ({ onLogin, switchToSignup }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const form = e.target;
      form.classList.add("shake");
      setTimeout(() => form.classList.remove("shake"), 500);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLogin();
      navigate("/dashboard");
      
      showSuccessMessage("Login successful! Redirecting...");
      
    }, 1500);
  };

  const handleDemoLogin = () => {
    setFormData({
      email: "demo@smartbudget.com",
      password: "demopass123",
      rememberMe: false
    });
  };

  const handleSocialLogin = (provider) => {
    showSuccessMessage(`Logging in with ${provider}...`);
  };

  const showSuccessMessage = (message) => {
    const successMessage = document.createElement("div");
    successMessage.className = "alert-success";
    successMessage.innerHTML = `<FaCheckCircle style="margin-right: 8px;" />${message}`;
    document.body.appendChild(successMessage);
    
    setTimeout(() => successMessage.remove(), 3000);
  };

  return (
    <>
      {/* Demo Button */}
      <button 
        className="btn-demo"
        onClick={handleDemoLogin}
      >
        <FaCheckCircle className="me-2" />
        Try Demo Account
        <FaArrowRight className="ms-2" />
      </button>

      {/* Form */}
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
          </div>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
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
            />
            <span>Remember me</span>
          </label>
          <a href="#" className="forgot-password">
            Forgot Password?
          </a>
        </div>

        <button 
          type="submit" 
          className="btn-submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="loading-spinner"></span>
          ) : (
            <>
              Login to Account
              <FaArrowRight className="ms-2" />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="divider">
        <span>or continue with</span>
      </div>

      {/* Social Login */}
      <div className="social-login">
        <button 
          className="btn-social google"
          onClick={() => handleSocialLogin("Google")}
        >
          <FaGoogle />
          <span>Google</span>
        </button>
        <button 
          className="btn-social facebook"
          onClick={() => handleSocialLogin("Facebook")}
        >
          <FaFacebook />
          <span>Facebook</span>
        </button>
      </div>

      {/* Switch to Signup */}
      <div className="auth-switch">
        <p>
          Don't have an account?{" "}
          <button onClick={switchToSignup}>
            Sign up now
          </button>
        </p>
      </div>

     
      
    </>
  );
};

export default Login;