'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '../hooks/auth';

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  const { user, logout } = useAuth();
  const isSuperAdmin = user?.role === 'superadmin';
  const isAdminEmpresa = user?.role === 'admin_empresa';

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-800 text-white p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          {/* Temporariamente comentado - user?.empresa && (
            <p className="text-sm text-gray-300 mt-1">{user.empresa.nome}</p>
          ) */}
        </div>
        <nav className="flex flex-col gap-2">
          <a href="/" className="hover:bg-gray-700 p-2 rounded">📊 Dashboard</a>
          
          {/* Menu para SuperAdmin */}
          {isSuperAdmin && (
            <>
              <div className="border-t border-gray-600 my-2"></div>
              <div className="text-xs text-gray-400 uppercase font-semibold mb-2">Super Admin</div>
              <a href="/empresas" className="hover:bg-gray-700 p-2 rounded">🏢 Empresas</a>
              <a href="/finance/plans" className="hover:bg-gray-700 p-2 rounded">💰 Planos Financeiros</a>
              <a href="/finance/reports-all" className="hover:bg-gray-700 p-2 rounded">📈 Relatórios Globais</a>
            </>
          )}
          
          {/* Menu comum */}
          <div className="border-t border-gray-600 my-2"></div>
          <div className="text-xs text-gray-400 uppercase font-semibold mb-2">Operações</div>
          <a href="/rides" className="hover:bg-gray-700 p-2 rounded">🚗 Corridas</a>
          <a href="/drivers" className="hover:bg-gray-700 p-2 rounded">👨‍🔧 Motoristas</a>
          <a href="/clients" className="hover:bg-gray-700 p-2 rounded">👥 Clientes</a>
          
          <div className="border-t border-gray-600 my-2"></div>
          <div className="text-xs text-gray-400 uppercase font-semibold mb-2">Configurações</div>
          <a href="/categories" className="hover:bg-gray-700 p-2 rounded">🏷️ Categorias</a>
          <a href="/pricing" className="hover:bg-gray-700 p-2 rounded">💲 Tabela de Preços</a>
          <a href="/simulation" className="hover:bg-gray-700 p-2 rounded">🧮 Simulação</a>
          
          {/* Menu para AdminEmpresa */}
          {isAdminEmpresa && (
            <>
              <div className="border-t border-gray-600 my-2"></div>
              <div className="text-xs text-gray-400 uppercase font-semibold mb-2">Financeiro</div>
              <a href="/finance/reports" className="hover:bg-gray-700 p-2 rounded">📊 Repasses</a>
              <a href="/payouts" className="hover:bg-gray-700 p-2 rounded">💳 Histórico</a>
            </>
          )}
          
          <div className="border-t border-gray-600 mt-4 pt-4">
            {user && (
              <div className="mb-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  {isSuperAdmin ? '�' : '🏢'} {user.name}
                </div>
                <div className="text-xs text-gray-400">
                  {isSuperAdmin ? 'Super Admin' : 'Admin da Empresa'}
                </div>
              </div>
            )}
            <button
              onClick={logout}
              className="w-full text-left hover:bg-gray-700 p-2 rounded text-red-300"
            >
              🚪 Sair
            </button>
          </div>
        </nav>
      </aside>
      <main className="flex-1 p-6 bg-gray-100 overflow-auto">{children}</main>
    </div>
  );
}
