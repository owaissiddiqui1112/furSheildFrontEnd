import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const UserContext = createContext(undefined);

export const UserProvider = ({ children }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'Vaccination Reminder',
      message: 'Max is due for his annual vaccination next week',
      type: 'warning',
      timestamp: new Date()
    }
  ]);

  // Check for existing token on app load
  useEffect(() => {
    console.log("HELLO WROLD")
    const token = localStorage.getItem('token');
    if (token) {
      fetch("http://localhost:5000/api/auth/me", {
        method: "GET",
        headers: {
          "authorization": token
        }
      })
        .then(userData => {
          // console.log("HELLO WROLD", userData)
          return userData.json()
        }).then((data) => {
          setUser(data)
          console.log(data)
        })
        .catch(() => {
          localStorage.removeItem('token');
        });
    }
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.login(credentials);
      console.log(response)
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.register(userData);
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate("/login")
  };

  const addNotification = (notification) => {
    setNotifications(prev => [
      ...prev,
      { ...notification, id: Date.now().toString() }
    ]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <UserContext.Provider value={{
      user,
      login,
      register,
      logout,
      notifications,
      addNotification,
      removeNotification
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};