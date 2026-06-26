'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from './types';
import { getCurrentUser, setCurrentUser, refreshCurrentUser } from './storage';
import { seedData } from './seed';

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  refresh: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  refresh: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    seedData();
    const u = refreshCurrentUser();
    setUser(u);
  }, []);

  function login(u: User) {
    setCurrentUser(u);
    setUser(u);
  }

  function logout() {
    setCurrentUser(null);
    setUser(null);
  }

  function refresh() {
    const u = refreshCurrentUser();
    setUser(u);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
