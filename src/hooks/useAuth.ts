'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '../services/api';
import { UserRole } from '../utils/permissions';

type User = {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  companyId?: string;    // ID da empresa (para ADMIN_EMPRESA e USUARIO_COMUM)
  companyName?: string;  // Nome da empresa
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
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setIsLoading(false);
        return;
      }

      // Configurar header padrão
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Verificar se o token é válido
      const response = await api.get('/auth/me');
      setUser(response.data);
    } catch (error) {
      // Token inválido, remover
      localStorage.removeItem('adminToken');
      delete api.defaults.headers.common['Authorization'];
    } finally {
      setIsLoading(false);
    }
  }

  async function login(email: string, password: string) {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;
      
      // Salvar token no localStorage
      localStorage.setItem('adminToken', token);
      
      // Configurar header padrão
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Atualizar estado do usuário
      setUser(userData);
      
      // Redirecionar para dashboard
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Erro no login:', error);
      throw new Error(error.response?.data?.message || 'Erro no login');
    }
  }

  function logout() {
    // Remover token
    localStorage.removeItem('adminToken');
    delete api.defaults.headers.common['Authorization'];
    
    // Limpar estado
    setUser(null);
    
    // Redirecionar para login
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

// Hook para proteger páginas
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
