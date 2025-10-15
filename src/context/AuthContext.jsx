import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_BASE = process.env.REACT_APP_API_URL || 'https://web-production-4296c.up.railway.app/api';

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  // Check if user is already logged in on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const storedToken = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        const storedUser = localStorage.getItem('userData') || sessionStorage.getItem('userData');
        
        if (storedToken && storedUser) {
          // Verify token is still valid
          const response = await axios.get(`${API_BASE}/auth/verify`, {
            headers: { 
              'Authorization': `Bearer ${storedToken}`,
              'Content-Type': 'application/json'
            }
          });

          if (response.data.success) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
            
            // Set default axios header
            axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          } else {
            // Token is invalid, clear stored data
            logout();
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        // If token verification fails, clear stored data
        logout();
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = (authToken, userData, rememberMe = true) => {
    setToken(authToken);
    setUser(userData);
    setIsAuthenticated(true);

    // Store in localStorage or sessionStorage based on rememberMe
    if (rememberMe) {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('userData', JSON.stringify(userData));
    } else {
      sessionStorage.setItem('authToken', authToken);
      sessionStorage.setItem('userData', JSON.stringify(userData));
    }

    // Set default axios header
    axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);

    // Clear stored data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userData');

    // Remove axios header
    delete axios.defaults.headers.common['Authorization'];
  };

  // Update user data
  const updateUser = (updatedUserData) => {
    setUser(updatedUserData);
    
    // Update stored data
    const storedInLocal = localStorage.getItem('userData');
    if (storedInLocal) {
      localStorage.setItem('userData', JSON.stringify(updatedUserData));
    } else {
      sessionStorage.setItem('userData', JSON.stringify(updatedUserData));
    }
  };

  // Check if user has specific role
  const hasRole = (requiredRole) => {
    return user && user.role === requiredRole;
  };

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    return user && roles.includes(user.role);
  };

  // Get auth headers for API calls
  const getAuthHeaders = () => {
    return token ? {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    } : {
      'Content-Type': 'application/json'
    };
  };

  const value = {
    // State
    isAuthenticated,
    user,
    token,
    loading,
    
    // Actions
    login,
    logout,
    updateUser,
    
    // Utilities
    hasRole,
    hasAnyRole,
    getAuthHeaders
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };