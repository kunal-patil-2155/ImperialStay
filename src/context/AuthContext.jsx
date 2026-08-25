import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

export const USER_ROLES = {
  OWNER: 'Owner',
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  HOTEL_MANAGER: 'Hotel Manager',
  RECEPTIONIST: 'Receptionist',
  ACCOUNTANT: 'Accountant',
  HR_MANAGER: 'HR Manager',
  HOUSEKEEPING: 'Housekeeping',
  MAINTENANCE: 'Maintenance',
  RESTAURANT_MANAGER: 'Restaurant Manager',
  LAUNDRY_STAFF: 'Laundry Staff',
  SECURITY: 'Security',
  CUSTOMER: 'Customer',
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('imperialstay_token'));
  const [authLoading, setAuthLoading] = useState(true);

  // Validate session on application startup via Express GET /api/v1/auth/me
  useEffect(() => {
    const verifyAuthSession = async () => {
      const storedToken = localStorage.getItem('imperialstay_token');
      if (!storedToken) {
        setUser(null);
        setAuthLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        const userData = response.data?.user || response.data;
        if (userData) {
          setUser(userData);
          setToken(storedToken);
        } else {
          throw new Error('Invalid user payload');
        }
      } catch (error) {
        console.warn('[Auth] Session validation failed or expired token:', error?.message);
        localStorage.removeItem('imperialstay_token');
        localStorage.removeItem('imperialstay_user');
        setUser(null);
        setToken(null);
      } finally {
        setAuthLoading(false);
      }
    };

    verifyAuthSession();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: jwtToken, user: loggedUser } = response.data;

      if (!jwtToken || !loggedUser) {
        throw new Error('Authentication failed: Missing token or user profile');
      }

      setUser(loggedUser);
      setToken(jwtToken);
      localStorage.setItem('imperialstay_token', jwtToken);
      localStorage.setItem('imperialstay_user', JSON.stringify(loggedUser));
      toast.success(`Welcome back, ${loggedUser.name} (${loggedUser.role})`);
      return loggedUser;
    } catch (error) {
      setUser(null);
      setToken(null);
      localStorage.removeItem('imperialstay_token');
      localStorage.removeItem('imperialstay_user');
      const errorMsg = error.response?.data?.message || error.message || 'Login failed. Please check credentials.';
      toast.error(errorMsg, { id: 'auth-login-error' });
      throw new Error(errorMsg);
    }
  };

  const switchRole = async (newRole) => {
    if (import.meta.env.DEV) {
      setUser((prev) => (prev ? { ...prev, role: newRole } : prev));
      toast.success(`[DEV ONLY] Switched role view preview to ${newRole}`);
    } else {
      toast.error('Role switching is disabled in production.');
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.log('[Auth] Logout completed');
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('imperialstay_token');
      localStorage.removeItem('imperialstay_user');
      toast.success('Logged out successfully');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        isAuthenticated: !!user,
        login,
        logout,
        switchRole,
        availableRoles: Object.values(USER_ROLES),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
