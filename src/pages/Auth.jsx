import { useState, useEffect } from "react";
import Login from "../components/Login.jsx";
import SignUp from "../components/SignUp.jsx";
import { FaWallet, FaLock, FaChartLine, FaUsers, FaMobileAlt, FaCreditCard, FaSignOutAlt } from "react-icons/fa";

const Auth = () => {
  const [mode, setMode] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const startAnimation = setTimeout(() => setAnimate(true), 0);
    const timer = setTimeout(() => setAnimate(false), 500);
    return () => {
      clearTimeout(startAnimation);
      clearTimeout(timer);
    };
  }, [mode]);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleSignup = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className={`auth-card ${animate ? "card-flip" : ""}`}>
          <div className="auth-header">
            <div className="auth-logo">
              <FaWallet className="logo-icon" />
              <h2>Smart<span className="logo-highlight">Budget</span></h2>
            </div>
            <p className="auth-subtitle">
              {mode === "login" 
                ? "Welcome back! Login to continue" 
                : "Create account to start budgeting"}
            </p>
          </div>

          <div className="auth-toggle">
            <div 
              className="toggle-indicator" 
              style={{ left: mode === "login" ? "0" : "50%" }}
            />
            <button
              className={`toggle-btn ${mode === "login" ? "active" : ""}`}
              onClick={() => setMode("login")}
              disabled={isLoading}
            >
              <FaLock className="me-2" />
              Login
            </button>
            <button
              className={`toggle-btn ${mode === "signup" ? "active" : ""}`}
              onClick={() => setMode("signup")}
              disabled={isLoading}
            >
              <FaWallet className="me-2" />
              Sign Up
            </button>
          </div>

          {mode === "login" ? (
            <Login 
              onLogin={handleLogin}
              switchToSignup={() => setMode("signup")}
            />
          ) : (
            <SignUp 
              onSignup={handleSignup}
              switchToLogin={() => setMode("login")}
            />
          )}

         
        </div>
      </div>
    </div>
  );
};

export default Auth;