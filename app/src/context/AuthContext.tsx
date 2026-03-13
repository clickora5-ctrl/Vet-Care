import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, UserRole } from '@/types';
import { useLocalStorage, generateId } from '@/hooks/useStorage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasRole: (roles: UserRole[]) => boolean;
  updateUser: (id: string, updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default admin account
const DEFAULT_ADMIN: User = {
  id: generateId(),
  name: 'Admin',
  email: 'admin@vetcare.com',
  password: 'admin123',
  role: 'admin',
  phone: '+1 234 567 8900',
  createdAt: new Date().toISOString(),
  isActive: true
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useLocalStorage<User[]>('vetcare_users', [DEFAULT_ADMIN]);
  const [user, setUser] = useLocalStorage<User | null>('vetcare_current_user', null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if admin exists, if not create default
    const adminExists = users.some(u => u.role === 'admin');
    if (!adminExists) {
      setUsers(prev => [...prev, DEFAULT_ADMIN]);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = users.find(u => u.email === email && u.password === password && u.isActive);
    
    if (foundUser) {
      setUser(foundUser);
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    } else {
      setIsLoading(false);
      return { success: false, message: 'Invalid email or password' };
    }
  }, [users, setUser]);

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const hasRole = useCallback((roles: UserRole[]): boolean => {
    if (!user) return false;
    return roles.includes(user.role);
  }, [user]);

  const updateUser = useCallback((id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => 
      u.id === id ? { ...u, ...updates } : u
    ));
    if (user?.id === id) {
      setUser({ ...user, ...updates });
    }
  }, [setUsers, setUser, user]);

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading,
    hasRole,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Hook to manage users (for admin)
export function useUserManagement() {
  const [users, setUsers] = useLocalStorage<User[]>('vetcare_users', []);

  const addUser = useCallback((userData: Omit<User, 'id' | 'createdAt'>): User => {
    const newUser: User = {
      ...userData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  }, [setUsers]);

  const updateUser = useCallback((id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, ...updates } : user
    ));
  }, [setUsers]);

  const deleteUser = useCallback((id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  }, [setUsers]);

  const getUserById = useCallback((id: string): User | undefined => {
    return users.find(user => user.id === id);
  }, [users]);

  const getUserByEmail = useCallback((email: string): User | undefined => {
    return users.find(user => user.email === email);
  }, [users]);

  const getDoctors = useCallback((): User[] => {
    return users.filter(user => user.role === 'doctor' && user.isActive);
  }, [users]);

  const getClients = useCallback((): User[] => {
    return users.filter(user => user.role === 'client' && user.isActive);
  }, [users]);

  return {
    users,
    addUser,
    updateUser,
    deleteUser,
    getUserById,
    getUserByEmail,
    getDoctors,
    getClients
  };
}
