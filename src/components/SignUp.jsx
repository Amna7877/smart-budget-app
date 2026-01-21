import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash,
  FaGoogle,
  FaFacebook,
  FaCheckCircle,
  FaChartPie,
  FaUsers,
  FaHome,
  FaBriefcase,
  FaCalendarAlt,
  FaArrowRight,
  FaShieldAlt
} from "react-icons/fa";

const SignUp = ({ switchToLogin }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    budgetType: "",
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    message: ""
  });

  const budgetTypes = [
    { value: "", label: "Choose budget type", icon: null },
    { value: "couple", label: "Couple / Wedding", icon: <FaUsers /> },
    { value: "family", label: "Family Budget", icon: <FaHome /> },
    { value: "personal", label: "Personal Finance", icon: <FaUser /> },
    { value: "business", label: "Business Budget", icon: <FaBriefcase /> },
    { value: "event", label: "Event Planning", icon: <FaCalendarAlt /> }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }

    if (name === "password") {
      checkPasswordStrength(value);
    }

    if (name === "confirmPassword") {
      if (value && value !== formData.password) {
        setErrors(prev => ({
          ...prev,
          confirmPassword: "Passwords do not match"
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          confirmPassword: ""
        }));
      }
    }
  };

  const checkPasswordStrength = (password) => {
    let score = 0;
    let message = "";

    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    switch (score) {
      case 0:
        message = "Very Weak";
        break;
      case 1:
        message = "Weak";
        break;
      case 2:
        message = "Fair";
        break;
      case 3:
        message = "Good";
        break;
      case 4:
        message = "Strong";
        break;
      default:
        message = "";
    }

    setPasswordStrength({ score, message });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.budgetType) {
      newErrors.budgetType = "Please select a budget type";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms";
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
      
      const successMessage = document.createElement("div");
      successMessage.className = "alert-success";
      successMessage.innerHTML = `
        <FaCheckCircle style="margin-right: 10px;" />
        Account created successfully! Redirecting to dashboard...
      `;
      document.body.appendChild(successMessage);

      localStorage.setItem("authToken", "demo-token");
      localStorage.setItem("user", JSON.stringify({
        name: formData.fullName,
        email: formData.email,
        budgetType: formData.budgetType
      }));

      setTimeout(() => {
        if (successMessage.parentNode) {
          successMessage.remove();
        }
        navigate("/dashboard");
      }, 2000);

      setTimeout(() => successMessage.remove(), 3000);
    }, 2000);
  };

  const handleSocialSignup = (provider) => {
    const message = document.createElement("div");
    message.className = "alert-success";
    message.innerHTML = `
      <FaCheckCircle style="margin-right: 10px;" />
      Signing up with ${provider}...
    `;
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 3000);
  };

  return (
    <div className="signup-container">
      <button 
        className="btn-demo"
        onClick={() => {
          setFormData({
            fullName: "Demo User",
            email: "demo@smartbudget.com",
            password: "SecurePass123!",
            confirmPassword: "SecurePass123!",
            budgetType: "personal",
            agreeTerms: true
          });
          checkPasswordStrength("SecurePass123!");
        }}
      >
        <FaCheckCircle className="me-2" />
        Fill Demo Data
        <FaArrowRight className="ms-2" />
      </button>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className={errors.fullName ? "error" : ""}
              disabled={isLoading}
            />
          </div>
          {errors.fullName && <span className="error-message">{errors.fullName}</span>}
        </div>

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
              disabled={isLoading}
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
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
              disabled={isLoading}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex="-1"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          
          {formData.password && (
            <div className="password-strength">
              <div className="strength-info">
                <span>Strength: </span>
                <strong className={`strength-${passwordStrength.message.toLowerCase().replace(" ", "-")}`}>
                  {passwordStrength.message}
                </strong>
              </div>
              <div className="strength-bar">
                <div 
                  className={`strength-fill strength-${passwordStrength.score >= 4 ? "strong" : passwordStrength.score >= 3 ? "medium" : "weak"}`}
                  style={{ width: `${(passwordStrength.score / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
          
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <div className="form-group">
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? "error" : ""}
              disabled={isLoading}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              tabIndex="-1"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
        </div>

        <div className="form-group">
          <div className="select-group">
            <FaChartPie className="select-icon" />
            <select
              name="budgetType"
              value={formData.budgetType}
              onChange={handleChange}
              className={`auth-select ${errors.budgetType ? "error" : ""}`}
              disabled={isLoading}
            >
              {budgetTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          {errors.budgetType && <span className="error-message">{errors.budgetType}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label className={`checkbox ${errors.agreeTerms ? "error" : ""}`}>
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              disabled={isLoading}
            />
            <span>
              I agree to the{" "}
              <a href="#" className="terms-link">Terms & Conditions</a>
              {" "}and{" "}
              <a href="#" className="terms-link">Privacy Policy</a>
            </span>
          </label>
          {errors.agreeTerms && <span className="error-message">{errors.agreeTerms}</span>}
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
              Create Account
              <FaArrowRight className="ms-2" />
            </>
          )}
        </button>
      </form>

      <div className="divider">
        <span>or sign up with</span>
      </div>

      <div className="social-login">
        <button
          className="btn-social google"
          onClick={() => handleSocialSignup("Google")}
          disabled={isLoading}
        >
          <FaGoogle />
          <span>Google</span>
        </button>
        <button
          className="btn-social facebook"
          onClick={() => handleSocialSignup("Facebook")}
          disabled={isLoading}
        >
          <FaFacebook />
          <span>Facebook</span>
        </button>
      </div>

      <div className="auth-switch">
        <p>
          Already have an account?{" "}
          <button onClick={switchToLogin} disabled={isLoading}>
            Login here
          </button>
        </p>
      </div>

      
    </div>
  );
};

export default SignUp;