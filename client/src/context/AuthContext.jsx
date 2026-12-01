import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchCurrentAdmin,
  loginAdmin,
  logoutAdmin,
} from '../lib/adminService.js';
import { ApiError } from '../lib/apiClient.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const refreshSession = useCallback(async () => {
    setCheckingAuth(true);
    try {
      const response = await fetchCurrentAdmin();
      setAdmin(response?.data?.admin || null);
    } catch {
      setAdmin(null);
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const login = useCallback(async ({ email, password }) => {
    const response = await loginAdmin({ email, password });
    const loggedInAdmin = response?.data?.admin || null;
    setAdmin(loggedInAdmin);
    return loggedInAdmin;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAdmin();
    } finally {
      setAdmin(null);
    }
  }, []);

  const handleAuthError = useCallback((err) => {
    if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
      setAdmin(null);
      return true;
    }
    return false;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        checkingAuth,
        login,
        logout,
        refreshSession,
        handleAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return ctx;
}
