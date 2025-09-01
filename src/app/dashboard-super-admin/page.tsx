'use client';

import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function DashboardSuperAdmin() {
  const auth = useAuth();
  const { user, isAuthenticated, logout } = auth;
  const router = useRouter();

  // Verificar se é Super Admin usando type assertion
  const isSuperAdmin = (user as any)?.userRole === 'SUPER_ADMIN';

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    if (!isSuperAdmin) {
      router.push('/dashboard-admin-empresa');
      return;
    }
  }, [isAuthenticated, isSuperAdmin, router]);

  if (!isAuthenticated || !isSuperAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="flex items-center px-6 py-4 border-b">
            <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">🚛</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">So-Retorno</h1>
              <span className="text-xs text-purple-600">Super Admin</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Dashboard
              </h3>
              <Link
                href="/dashboard-super-admin"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">📊</span>
                Visão Geral
              </Link>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Gestão de Empresas
              </h3>
              <Link
                href="/empresas"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">🏢</span>
                Empresas Cadastradas
              </Link>
              <Link
                href="/empresas-operacao"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">🚛</span>
                Empresas em Operação
              </Link>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Sistema
              </h3>
              <Link
                href="/finance/plans"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">💰</span>
                Planos e Tarifas
              </Link>
              <Link
                href="/categories"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">📋</span>
                Categorias
              </Link>
              <Link
                href="/pricing"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">💲</span>
                Tabela de Preços
              </Link>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Acesso Rápido
              </h3>
              <Link
                href="/rides"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">🚗</span>
                Corridas
              </Link>
              <Link
                href="/drivers"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">👨‍💼</span>
                Motoristas
              </Link>
              <Link
                href="/clients"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">👥</span>
                Clientes
              </Link>
              <Link
                href="/simulation"
                className="flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="mr-3">🧮</span>
                Simulação
              </Link>
            </div>
          </nav>

          {/* User Info & Logout */}
          <div className="border-t px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-sm font-bold">👑</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="Sair"
              >
                🚪
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  👑 Painel Super Administrador
                </h2>
                <p className="text-gray-600">
                  Acesso completo ao sistema multi-tenant
                </p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                Sistema Online
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 px-6 py-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-lg p-6 mb-8 text-white">
              <h2 className="text-2xl font-bold mb-2">
                Bem-vindo ao Painel Super Admin
              </h2>
              <p className="text-purple-100">
                Gerencie todas as empresas, usuários e configurações do sistema.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600 font-bold">🏢</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Total de Empresas
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          12
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold">👥</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Total de Usuários
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          245
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">🚛</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Corridas Ativas
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          89
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600 font-bold">💰</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Receita do Mês
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          R$ 45.230
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link
                  href="/empresas"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span className="text-2xl mb-2">🏢</span>
                  <span className="text-sm font-medium text-gray-900">Gerenciar Empresas</span>
                </Link>
                
                <Link
                  href="/empresas-operacao"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span className="text-2xl mb-2">🚛</span>
                  <span className="text-sm font-medium text-gray-900">Empresas em Operação</span>
                </Link>
                
                <Link
                  href="/drivers"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span className="text-2xl mb-2">👨‍💼</span>
                  <span className="text-sm font-medium text-gray-900">Motoristas</span>
                </Link>
                
                <Link
                  href="/simulation"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span className="text-2xl mb-2">🧮</span>
                  <span className="text-sm font-medium text-gray-900">Simulação</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}