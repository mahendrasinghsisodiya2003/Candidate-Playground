import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setUser({ token });
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <Authcontext.Provider value={{ user, setUser, logout, api: API }}>
      {children}
    </Authcontext.Provider>
  );
};