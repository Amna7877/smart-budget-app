import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaSpinner, FaShieldAlt } from "react-icons/fa";

const ProtectedRoute = ({ children, user }) => {
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingProgress, setCheckingProgress] = useState(0);

  useEffect(() => {
    const checkAuth = async () => {
      // Simulate checking progress
      const progressInterval = setInterval(() => {
        setCheckingProgress(prev => Math.min(prev + 10, 90));
      }, 100);

      try {
        // Check multiple authentication sources
        const token = localStorage.getItem("authToken");
        const storedUser = localStorage.getItem("user");
        const sessionToken = sessionStorage.getItem("authToken");
        
        console.log("🔐 Auth Check:", { 
          token, 
          storedUser, 
          sessionToken,
          propsUser: user 
        });
        
        // Multiple checks for authentication
        const authChecks = [
          user,                          // From props
          token,                         // localStorage token
          storedUser,                    // localStorage user
          sessionToken                   // sessionStorage token
        ];
        
        const hasAuth = authChecks.some(check => {
          if (!check) return false;
          if (typeof check === 'string') {
            try {
              JSON.parse(check);
              return true;
            } catch {
              return check.length > 0;
            }
          }
          return true;
        });
        
        console.log("✅ Auth Result:", hasAuth);
        
        if (hasAuth) {
          setIsAuthenticated(true);
          
          // Ensure user data is properly set if only token exists
          if (token && !storedUser) {
            // Create default user data if missing
            const defaultUser = {
              name: "SmartBudget User",
              email: "user@smartbudget.com",
              budgetType: "Personal",
              lastLogin: new Date().toISOString()
            };
            localStorage.setItem('user', JSON.stringify(defaultUser));
          }
        } else {
          console.log("❌ No valid authentication found");
        }
        
      } catch (error) {
        console.error("Auth check error:", error);
        setIsAuthenticated(false);
      } finally {
        clearInterval(progressInterval);
        setCheckingProgress(100);
        setTimeout(() => setIsChecking(false), 300);
      }
    };

    checkAuth();
  }, [user]);

  if (isChecking) {
    return (
      <div className="auth-loading" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh',
        background: 'linear-gradient(135deg, #f5f9ff 0%, #f0f7f0 100%)',
        padding: '40px 20px'
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: '400px',
          width: '100%'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 30px',
            animation: 'pulse 2s infinite'
          }}>
            <FaShieldAlt style={{
              fontSize: '36px',
              color: 'white'
            }} />
          </div>
          
          <h3 style={{
            color: '#1a1a1a',
            marginBottom: '15px',
            fontWeight: '600'
          }}>
            Securing Your Dashboard
          </h3>
          
          <p style={{
            color: '#666',
            marginBottom: '30px',
            lineHeight: '1.5'
          }}>
            Please wait while we verify your credentials and load your data securely.
          </p>
          
          {/* Progress bar */}
          <div style={{
            height: '6px',
            background: 'rgba(0,0,0,0.1)',
            borderRadius: '3px',
            marginBottom: '20px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
              width: `${checkingProgress}%`,
              transition: 'width 0.3s ease',
              borderRadius: '3px'
            }}></div>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            color: '#4CAF50',
            fontSize: '0.9rem'
          }}>
            <FaSpinner className="spin" />
            <span>Verifying authentication... {checkingProgress}%</span>
          </div>
          
          <style jsx>{`
            @keyframes pulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.05); }
            }
            
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            
            .spin {
              animation: spin 1s linear infinite;
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log("🚨 Redirecting to auth page");
    
    // Store intended destination
    const currentPath = window.location.pathname;
    if (currentPath !== '/auth') {
      localStorage.setItem("redirectPath", currentPath);
      console.log("📝 Saved redirect path:", currentPath);
    }
    
    return <Navigate to="/auth" replace />;
  }

  console.log("✅ Access granted to protected route");
  return children;
};

export default ProtectedRoute;