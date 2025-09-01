'use client';

import { useAuth } from '../hooks/auth';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'SUPER_ADMIN' | 'ADMIN_EMPRESA' | 'USUARIO_COMUM';
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  requiredRole, 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // Aguarda carregar

    if (!isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    if (requiredRole && user) {
      // SuperAdmin tem acesso a tudo
      if ((user as any).userRole === 'SUPER_ADMIN') return;
      
      // Verificar papel específico
      if ((user as any).userRole !== requiredRole) {
        // Redirecionar para dashboard unificado
        router.push('/dashboard');
        return;
      }
    }
  }, [isAuthenticated, user, requiredRole, loading, router, redirectTo]);

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticação...</p>
        </div>
      </div>
    );
  }

  // Redirecionar se não autenticado
  if (!isAuthenticated) {
    return null;
  }

  // Redirecionar se não tem permissão
  if (requiredRole && user && (user as any).userRole !== requiredRole && (user as any).userRole !== 'SUPER_ADMIN') {
    return null;
  }

  return <>{children}</>;
}
