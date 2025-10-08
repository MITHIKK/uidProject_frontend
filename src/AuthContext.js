import React, { createContext, useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchCurrentUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      console.log('Attempting login for:', email);
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      console.log('Login response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Login successful, user data:', data.user);
        const { token: newToken, user: userData } = data;
        
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setUser(userData);
        
        toast.success(`Welcome back, ${userData.firstName}!`);
        return { success: true, user: userData };
      } else {
        const error = await response.json();
        console.error('Login failed:', error);
        toast.error(error.message || 'Login failed');
        return { success: false, message: error.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login network error:', error);
      toast.error('Network error. Please check if the server is running.');
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const register = async (userData) => {
    try {
      console.log('Attempting registration for:', userData.email);
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      console.log('Registration response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Registration successful, user data:', data.user);
        const { token: newToken, user: userInfo } = data;
        
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setUser(userInfo);
        
        toast.success(`Welcome to Music Academy, ${userInfo.firstName}!`);
        return { success: true, user: userInfo };
      } else {
        const error = await response.json();
        console.error('Registration failed:', error);
        toast.error(error.message || 'Registration failed');
        return { success: false, message: error.message || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration network error:', error);
      toast.error('Network error. Please check if the server is running.');
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};