'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '../services/api';
import { UserRole } from '../utils/permissions';

export type User = {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  companyId?: string;
  companyName?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simular autenticação para desenvolvimento
    const simulateAuth = () => {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        // Criar usuário mock para desenvolvimento
        const mockUser: User = {
          id: '1',
          email: 'admin@sistema.com',
          role: 'SUPER_ADMIN',
          name: 'Super Admin',
          companyId: undefined,
          companyName: undefined
        };
        setUser(mockUser);
        localStorage.setItem('adminToken', 'mock-token');
      } else {
        // Usuário já autenticado - recuperar dados do localStorage
        const savedUser = localStorage.getItem('userData');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        } else {
          // Criar usuário mock se não existe
          const mockUser: User = {
            id: '1',
            email: 'admin@sistema.com',
            role: 'SUPER_ADMIN',
            name: 'Super Admin',
            companyId: undefined,
            companyName: undefined
          };
          setUser(mockUser);
          localStorage.setItem('userData', JSON.stringify(mockUser));
        }
      }
      setIsLoading(false);
    };

    simulateAuth();
  }, []);

  async function login(email: string, password: string) {
    try {
      // Simular login para desenvolvimento
      if (email === 'admin@sistema.com' && password === 'admin123') {
        const mockUser: User = {
          id: '1',
          email: 'admin@sistema.com',
          role: 'SUPER_ADMIN',
          name: 'Super Admin',
          companyId: undefined,
          companyName: undefined
        };
        
        localStorage.setItem('adminToken', 'mock-token');
        localStorage.setItem('userData', JSON.stringify(mockUser));
        setUser(mockUser);
        router.push('/');
      } else {
        throw new Error('Credenciais inválidas');
      }
    } catch (error: any) {
      console.error('Erro no login:', error);
      throw new Error(error.message || 'Erro no login');
    }
  }

  function logout() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userData');
    setUser(null);
    router.push('/login');
  }

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user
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

export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  return { isAuthenticated, isLoading };
}
