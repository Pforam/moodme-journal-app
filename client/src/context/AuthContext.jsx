// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import setAuthToken from '../utils/setAuthToken';

// 1. Create the context
const AuthContext = createContext();

// 2. Create the "Provider" component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // This useEffect will run once when the app loads
  // It tries to "re-login" the user if the token exists
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const savedUser = JSON.parse(localStorage.getItem('user'));

      if (token && savedUser) {
        setAuthToken(token); // Set the axios header
        setUser(savedUser); // Set the user in our global state
      }
    } catch (e) {
      console.error("Could not load user from localStorage", e);
      // If any error, clear everything
      localStorage.clear();
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    // This function will be called from Login.jsx
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData.user));
    setAuthToken(userData.token);
    setUser(userData.user);
  };

  const logout = () => {
    // This function will be called from App.jsx
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 3. Create a simple "hook" to use the context
export const useAuth = () => {
  return useContext(AuthContext);
};