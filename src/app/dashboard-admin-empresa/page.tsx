'use client';

import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function DashboardAdminEmpresa() {
  const { user, isAuthenticated, isAdminEmpresa, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    if (!isAdminEmpresa && user?.userRole !== 'SUPER_ADMIN') {
      router.push('/dashboard-usuario');
      return;
    }
  }, [isAuthenticated, isAdminEmpresa, user, router]);

  if (!isAuthenticated || (!isAdminEmpresa && user?.userRole !== 'SUPER_ADMIN')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">🚛</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">So-Retorno</h1>
              <span className="ml-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                🏢 Admin Empresa
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700">
                <span className="font-medium">{user?.name}</span>
                <span className="text-gray-500 ml-1">({user?.empresa?.nome})</span>
              </div>
              <button
                onClick={logout}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg shadow-lg p-6 mb-8 text-white">
            <h2 className="text-2xl font-bold mb-2">
              🏢 Painel Administrativo - {user?.empresa?.nome}
            </h2>
            <p className="text-blue-100">
              Gerencie sua empresa, equipe e operações de guincho.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-blue-200">CNPJ:</span>
                <span className="ml-2 font-medium">{user?.empresa?.cnpj}</span>
              </div>
              <div>
                <span className="text-blue-200">Cidade:</span>
                <span className="ml-2 font-medium">{user?.empresa?.cidade}</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold">👨‍💼</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Motoristas
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        24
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
                        Corridas Hoje
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        15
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
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-yellow-600 font-bold">⏱️</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Em Andamento
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        7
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
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold">💰</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Receita Mês
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        R$ 45.200
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Management Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Operations Management */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <span className="mr-2">🚛</span>
                  Gestão Operacional
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <Link
                    href="/rides"
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Corridas</h4>
                        <p className="text-sm text-gray-600">Gerenciar solicitações e status das corridas</p>
                      </div>
                      <span className="text-gray-400">→</span>
                    </div>
                  </Link>
                  
                  <Link
                    href="/drivers"
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Motoristas</h4>
                        <p className="text-sm text-gray-600">Cadastro e gestão da equipe</p>
                      </div>
                      <span className="text-gray-400">→</span>
                    </div>
                  </Link>

                  <Link
                    href="/clients"
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Clientes</h4>
                        <p className="text-sm text-gray-600">Base de clientes e histórico</p>
                      </div>
                      <span className="text-gray-400">→</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Financial Management */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <span className="mr-2">💰</span>
                  Gestão Financeira
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <Link
                    href="/finance/reports"
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Relatórios Financeiros</h4>
                        <p className="text-sm text-gray-600">Receitas, custos e take rates</p>
                      </div>
                      <span className="text-gray-400">→</span>
                    </div>
                  </Link>
                  
                  <Link
                    href="/simulation"
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Simulação de Preços</h4>
                        <p className="text-sm text-gray-600">Calcular custos e margens</p>
                      </div>
                      <span className="text-gray-400">→</span>
                    </div>
                  </Link>

                  <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div>
                      <h4 className="font-medium text-gray-900 flex items-center">
                        <span className="mr-2">📊</span>
                        Take Rate Atual
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">Taxa aplicada pela plataforma</p>
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          12% + R$ 2,50 por corrida
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <span className="mr-2">⚡</span>
                Ações Rápidas
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mb-2">📞</span>
                  <span className="text-sm font-medium text-gray-900">Nova Corrida</span>
                </button>
                
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mb-2">👨‍💼</span>
                  <span className="text-sm font-medium text-gray-900">Novo Motorista</span>
                </button>
                
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mb-2">📊</span>
                  <span className="text-sm font-medium text-gray-900">Relatório</span>
                </button>
                
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mb-2">🔧</span>
                  <span className="text-sm font-medium text-gray-900">Configurações</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
