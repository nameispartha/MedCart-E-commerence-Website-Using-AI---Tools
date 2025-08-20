import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in on app start
    const checkAuthStatus = () => {
      const savedUser = localStorage.getItem('medcart_user');
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Error parsing saved user data:', error);
          localStorage.removeItem('medcart_user');
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const signup = async (userData) => {
    try {
      // Simulate API call for signup
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create user object with ID
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString(),
        orders: []
      };
      
      // In a real app, you'd save this to your backend
      // For now, we'll just return success
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const login = async (email, password) => {
    try {
      // Simulate API call for login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you'd verify credentials with your backend
      // For demo purposes, we'll accept any email/password combination
      const demoUser = {
        id: 'demo_user_123',
        firstName: 'Demo',
        lastName: 'User',
        email: email,
        phone: '+1234567890',
        createdAt: new Date().toISOString(),
        orders: []
      };
      
      // Save user to localStorage
      localStorage.setItem('medcart_user', JSON.stringify(demoUser));
      
      setUser(demoUser);
      setIsAuthenticated(true);
      
      return { success: true, user: demoUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('medcart_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('medcart_user', JSON.stringify(updatedUser));
  };

  const addOrder = (order) => {
    if (user) {
      const updatedUser = {
        ...user,
        orders: [...user.orders, order]
      };
      setUser(updatedUser);
      localStorage.setItem('medcart_user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    signup,
    login,
    logout,
    updateUser,
    addOrder
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
