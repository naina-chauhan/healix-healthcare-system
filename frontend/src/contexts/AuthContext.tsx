import React, { createContext, useContext, useState, useCallback } from 'react';
import { User, UserRole } from '@/types/healthcare';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole, additionalData?: any) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const API_URL = 'http://localhost:5000/api';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('healix_user');
    const token = localStorage.getItem('healix_token');
    return stored && token ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string, selectedRole: UserRole): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Login failed:', error.message);
        return false;
      }

      const data = await response.json();
      
      // Validate that the selected role matches the user's actual role
      if (data.user.role !== selectedRole) {
        console.error(`Role mismatch: User is ${data.user.role} but tried to login as ${selectedRole}`);
        alert(`You are registered as ${data.user.role.toUpperCase()}. Please select the correct role to login.`);
        return false;
      }

      const userData: User = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        avatar: data.user.avatar,
      };

      setUser(userData);
      localStorage.setItem('healix_user', JSON.stringify(userData));
      localStorage.setItem('healix_token', data.token);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  }, []);

  const register = useCallback(async (
    name: string, 
    email: string, 
    password: string, 
    role: UserRole,
    additionalData?: any
  ): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name, 
          email, 
          password, 
          role,
          phone: additionalData?.phone || '',
          ...additionalData 
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Registration failed:', error.message);
        return false;
      }

      const data = await response.json();
      const userData: User = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
      };

      setUser(userData);
      localStorage.setItem('healix_user', JSON.stringify(userData));
      localStorage.setItem('healix_token', data.token);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('healix_user');
    localStorage.removeItem('healix_token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
