// client/src/context/AuthContext.jsx
import { createContext, useContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('ecolend_token') || '');
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('ecolend_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = (newToken, userData) => {
    localStorage.setItem('ecolend_token', newToken);
    setToken(newToken);
    if (userData) {
      localStorage.setItem('ecolend_user', JSON.stringify(userData));
      setUser(userData);
    }
  };

  const logout = () => {
    localStorage.removeItem('ecolend_token');
    localStorage.removeItem('ecolend_user');
    setToken('');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: Boolean(token), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);