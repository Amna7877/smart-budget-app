import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Features from "./components/Features.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { FaSpinner } from "react-icons/fa";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user data
    const checkUser = () => {
      console.log("🔍 Checking for existing user session...");
      
      try {
        const storedUser = localStorage.getItem("user");
        const token = localStorage.getItem("authToken");
        
        if (storedUser && token) {
          const parsedUser = JSON.parse(storedUser);
          console.log("👤 Found user in localStorage:", parsedUser.name);
          setUser(parsedUser);
        } else {
          console.log("📭 No user session found");
          setUser(null);
        }
      } catch (error) {
        console.error("❌ Error parsing user data:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();

    // Listen for auth success events
    const handleAuthSuccess = (event) => {
      console.log("🎉 Auth success event received:", event.detail);
      if (event.detail?.user) {
        setUser(event.detail.user);
        
        // Show success notification
        showSuccessNotification(event.detail.message || "Authentication successful!");
      }
    };

    // Listen for logout events
    const handleLogout = () => {
      console.log("👋 Logout event received");
      setUser(null);
    };

    window.addEventListener('authSuccess', handleAuthSuccess);
    window.addEventListener('logout', handleLogout);

    return () => {
      window.removeEventListener('authSuccess', handleAuthSuccess);
      window.removeEventListener('logout', handleLogout);
    };
  }, []);

  const showSuccessNotification = (message) => {
    // Remove any existing notification
    const existingNotification = document.querySelector('.auth-success-notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'auth-success-notification';
    notification.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="width: 24px; height: 24px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
          <span style="color: #4CAF50; font-weight: bold;">✓</span>
        </div>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 3000);
  };

  if (loading) {
    return (
      <div className="loading-screen" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
      }}>
        <div className="spinner" style={{
          width: '60px',
          height: '60px',
          border: '4px solid rgba(76, 175, 80, 0.1)',
          borderRadius: '50%',
          borderTopColor: '#4CAF50',
          animation: 'spin 1s linear infinite',
          marginBottom: '20px'
        }}></div>
        <p style={{
          color: '#666',
          fontSize: '1.1rem'
        }}>Loading SmartBudget...</p>
        
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Navbar user={user} />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route 
          path="/auth" 
          element={user ? <Navigate to="/dashboard" /> : <Auth />} 
        />
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;