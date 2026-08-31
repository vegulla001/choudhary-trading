import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { authStorage } from './authStorage';
import { api } from '../helper/api';
import { User } from '../utils/Types';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  loader: boolean;
  login: (
    username: string,
    password: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  const [loading, setLoading] = useState(true);
  const [loader,setLoader] = useState(false);

  useEffect(() => {
    restoreSession();
  }, []);

  async function restoreSession() {
    try {
      const sessionId = await authStorage.getSession();

      if (!sessionId) {
        return;
      }

      // Ask backend whether session is still valid
      const response = await api.get('/auth/me');
      setUser(response?.data?.data);
      setIsAuthenticated(true);
    } catch (error) {
      // Session exists locally but is no longer valid
      await authStorage.clearSession();

      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }

  async function login(
    email: string,
    password: string,
  ) {
    setLoader(true);
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const { sessionId, user } = response.data?.data;
      await authStorage.saveSession(sessionId);
      setUser(user);
      setIsAuthenticated(true);
      setLoader(false)
    } catch (error) {
      console.log('error',JSON.stringify(error))
      await authStorage.clearSession();
      setUser(null);
      setIsAuthenticated(false);
      setLoader(false);
    }
    
  }

  async function logout() {
    try {
      // Optional: tell backend
      await api.post('/auth/logout');
    } catch {
      // Even if backend logout fails,
      // clear local session.
    }

    await authStorage.clearSession();

    setUser(null);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        loader,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider',
    );
  }

  return context;
}