'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import GlobalLoading from '@/components/GlobalLoading';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { user, isLoading } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname();

  // Páginas que não devem ter o layout da sidebar (login, etc)
  const noLayoutPages = ['/login', '/login-simple', '/login-test', '/test-login'];
  const shouldShowLayout = !noLayoutPages.includes(pathname);

  // Loading state para autenticação
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-600">Verificando autenticação...</div>
        </div>
      </div>
    );
  }

  // Se não deve mostrar layout ou não tem usuário, renderiza apenas o children
  if (!shouldShowLayout || !user) {
    return <GlobalLoading>{children}</GlobalLoading>;
  }

  // Layout completo com sidebar
  return (
    <GlobalLoading>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </GlobalLoading>
  );
}
