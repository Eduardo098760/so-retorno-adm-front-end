'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/auth';
import {
  FaTruck,
  FaChartLine,
  FaBuilding,
  FaTruckMoving,
  FaDollarSign,
  FaClipboardList,
  FaTag,
  FaCar,
  FaUserTie,
  FaUsers,
  FaCalculator,
  FaBars,
  FaTimes,
  FaCrown,
  FaSignOutAlt
} from 'react-icons/fa';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  // Função para verificar se o usuário pode ver uma seção
  const canAccessRole = (role: string) => {
    const userRole = user?.role;
    if (userRole === 'SUPER_ADMIN') return true;
    return userRole === role;
  };

  // Função para verificar se o link está ativo
  const isActiveLink = (href: string) => {
    return pathname === href;
  };

  const menuItems = [
    // Dashboard
    {
      section: 'Dashboard',
      items: [
        {
          href: '/dashboard',
          icon: FaChartLine,
          label: 'Visão Geral',
          roles: ['SUPER_ADMIN', 'ADMIN_EMPRESA', 'USUARIO_COMUM']
        }
      ]
    },
    // Gestão de Empresas - apenas Super Admin
    {
      section: 'Gestão de Empresas',
      items: [
        {
          href: '/companies',
          icon: FaBuilding,
          label: 'Empresas Cadastradas',
          roles: ['SUPER_ADMIN']
        }
      ]
    },
    // Sistema - apenas Super Admin
    {
      section: 'Sistema',
      items: [
        {
          href: '/finance/plans',
          icon: FaDollarSign,
          label: 'Planos e Tarifas',
          roles: ['SUPER_ADMIN']
        },
        {
          href: '/categories',
          icon: FaClipboardList,
          label: 'Categorias',
          roles: ['SUPER_ADMIN']
        },
        {
          href: '/pricing-table',
          icon: FaTag,
          label: 'Tabela de Preços',
          roles: ['SUPER_ADMIN']
        }
      ]
    },
    // Operações - Admin Empresa e Super Admin
    {
      section: 'Operações',
      items: [
        {
          href: '/rides',
          icon: FaCar,
          label: 'Corridas',
          roles: ['ADMIN_EMPRESA', 'SUPER_ADMIN']
        },
        {
          href: '/drivers',
          icon: FaUserTie,
          label: 'Motoristas',
          roles: ['ADMIN_EMPRESA', 'SUPER_ADMIN']
        },
        {
          href: '/clients',
          icon: FaUsers,
          label: 'Clientes',
          roles: ['ADMIN_EMPRESA', 'SUPER_ADMIN']
        }
      ]
    },
    // Ferramentas - todos podem acessar
    {
      section: 'Ferramentas',
      items: [
        {
          href: '/simulation',
          icon: FaCalculator,
          label: 'Simulação',
          roles: ['SUPER_ADMIN', 'ADMIN_EMPRESA', 'USUARIO_COMUM']
        }
      ]
    }
  ];

  // Filtrar seções que o usuário pode acessar
  const visibleSections = menuItems.map(section => ({
    ...section,
    items: section.items.filter(item => 
      item.roles.some(role => canAccessRole(role))
    )
  })).filter(section => section.items.length > 0);

  return (
    <aside className={`bg-white shadow-lg transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} flex flex-col`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b">
        {!isCollapsed && (
          <div className="flex items-center">
            <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center mr-3">
              <FaTruck className="text-white text-sm" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">So-Retorno</h1>
              <span className="text-xs text-purple-600">
                {(user as any)?.userRole === 'SUPER_ADMIN' && 'Super Admin'}
                {(user as any)?.userRole === 'ADMIN_EMPRESA' && 'Admin Empresa'}
                {(user as any)?.userRole === 'USUARIO_COMUM' && 'Usuário'}
              </span>
            </div>
          </div>
        )}
        
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          title={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
        >
          {isCollapsed ? <FaBars className="text-gray-600" /> : <FaTimes className="text-gray-600" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {visibleSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            {!isCollapsed && (
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                {section.section}
              </h3>
            )}
            
            <div className="space-y-1">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                const isActive = isActiveLink(item.href);
                
                return (
                  <Link
                    key={itemIndex}
                    href={item.href}
                    className={`flex items-center px-3 py-2 rounded-lg transition-colors group ${
                      isActive
                        ? 'bg-purple-100 text-purple-700 border-r-2 border-purple-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    title={isCollapsed ? item.label : ''}
                  >
                    <Icon className={`flex-shrink-0 ${isCollapsed ? 'text-lg' : 'text-sm mr-3'} ${
                      isActive ? 'text-purple-600' : 'text-gray-500 group-hover:text-gray-700'
                    }`} />
                    
                    {!isCollapsed && (
                      <span className="text-sm font-medium truncate">
                        {item.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t px-2 py-4">
        {!isCollapsed ? (
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center min-w-0">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FaCrown className={`text-sm ${
                  (user as any)?.userRole === 'SUPER_ADMIN' ? 'text-purple-600' :
                  (user as any)?.userRole === 'ADMIN_EMPRESA' ? 'text-blue-600' :
                  'text-gray-600'
                }`} />
              </div>
              <div className="ml-3 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
              title="Sair"
            >
              <FaSignOutAlt className="text-sm" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <FaCrown className={`text-sm ${
                (user as any)?.userRole === 'SUPER_ADMIN' ? 'text-purple-600' :
                (user as any)?.userRole === 'ADMIN_EMPRESA' ? 'text-blue-600' :
                'text-gray-600'
              }`} />
            </div>
            <button
              onClick={logout}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100 mx-auto"
              title="Sair"
            >
              <FaSignOutAlt className="text-sm" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
