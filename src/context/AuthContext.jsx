import { createContext, useState, useCallback, useEffect, useMemo } from 'react';
import {
  ROLES,
  STORAGE_KEYS,
  DEFAULT_PROFILE,
  STUDENT_CREDENTIALS,
  ADMIN_CREDENTIALS,
} from '../utils/constants';
import { validateStudentLogin, validateAdminLogin } from '../utils/validators';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.AUTH);
      if (stored) return JSON.parse(stored);
    } catch {
      // xato
    }
    return { role: null, isAuthenticated: false, user: null };
  });

  const [profile, setProfile] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (stored) return JSON.parse(stored);
    } catch {
      // xato
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(auth));
    } catch {
      // xato
    }
  }, [auth]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // xato
    }
  }, [profile]);

  const loginStudent = useCallback((phone, password) => {
    const result = validateStudentLogin(phone, password);
    if (!result.isValid) {
      return { success: false, errors: result.errors };
    }

    const user = {
      role: ROLES.STUDENT,
      phone: STUDENT_CREDENTIALS.phone,
      loginAt: new Date().toISOString(),
    };

    setAuth({
      role: ROLES.STUDENT,
      isAuthenticated: true,
      user,
    });

    return { success: true };
  }, []);

  const loginAdmin = useCallback((login, password) => {
    const result = validateAdminLogin(login, password);
    if (!result.isValid) {
      return { success: false, errors: result.errors };
    }

    const user = {
      role: ROLES.ADMIN,
      login: ADMIN_CREDENTIALS.login,
      loginAt: new Date().toISOString(),
    };

    setAuth({
      role: ROLES.ADMIN,
      isAuthenticated: true,
      user,
    });

    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setAuth({ role: null, isAuthenticated: false, user: null });
  }, []);

  const logoutAdmin = useCallback(() => {
    setAuth({ role: null, isAuthenticated: false, user: null });
  }, []);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const isStudent = auth.role === ROLES.STUDENT && auth.isAuthenticated;
  const isAdmin = auth.role === ROLES.ADMIN && auth.isAuthenticated;

  const value = useMemo(
    () => ({
      auth,
      role: auth.role,
      user: auth.user,
      isAuthenticated: auth.isAuthenticated,
      isStudent,
      isAdmin,
      profile,
      loginStudent,
      loginAdmin,
      logout,
      logoutAdmin,
      updateProfile,
    }),
    [auth, isStudent, isAdmin, profile, loginStudent, loginAdmin, logout, logoutAdmin, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};