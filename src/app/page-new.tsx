'use client';

import { useState, useEffect } from 'react';
import { 
  FaBuilding, 
  FaUsers, 
  FaChartLine, 
  FaPlus, 
  FaCog, 
  FaFileAlt,
  FaCar,
  FaUserTie,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClipboardList,
  FaTags,
  FaExchangeAlt
} from 'react-icons/fa';
import { dashboardService } from '@/services/backend';

interface DashboardOverview {
  companies: {
    total: number;
    active: number;
  };
  drivers: {
    total: number;
    active: number;
    averageRating: number;
  };
  clients: {
    total: number;
    newThisMonth: number;
  };
  rides: {
    total: number;
    completed: number;
    pending: number;
    totalRevenue: number;
  };
  payouts: {
    pending: number;
    totalAmount: number;
  };
}

export default function Home() {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getOverview();
      setOverview(data);
      setError(null);
    } catch (err) {
      console.error('Erro ao carregar dashboard:', err);
      setError('Erro ao carregar dados do dashboard. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-600">Carregando dashboard...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Erro de Conexão
            </h3>
            <p className="mt-2 text-sm text-red-700">
              {error}
            </p>
            <button 
              onClick={loadDashboardData}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stats = overview ? [
    {
      title: 'Empresas',
      value: overview.companies.total.toString(),
      icon: FaBuilding,
      color: 'blue',
      subtitle: `${overview.companies.active} ativas`,
      change: '+12%',
      changeType: 'increase' as const
    },
    {
      title: 'Motoristas',
      value: overview.drivers.total.toString(),
      icon: FaUserTie,
      color: 'green',
      subtitle: `${overview.drivers.active} ativos`,
      change: '+8%',
      changeType: 'increase' as const
    },
    {
      title: 'Clientes',
      value: overview.clients.total.toString(),
      icon: FaUsers,
      color: 'purple',
      subtitle: `+${overview.clients.newThisMonth} este mês`,
      change: '+15%',
      changeType: 'increase' as const
    },
    {
      title: 'Corridas',
      value: overview.rides.total.toString(),
      icon: FaCar,
      color: 'orange',
      subtitle: `${overview.rides.completed} concluídas`,
      change: '+23%',
      changeType: 'increase' as const
    },
    {
      title: 'Receita Total',
      value: formatMoney(overview.rides.totalRevenue),
      icon: FaMoneyBillWave,
      color: 'emerald',
      subtitle: 'Este mês',
      change: '+18%',
      changeType: 'increase' as const
    },
    {
      title: 'Pagamentos Pendentes',
      value: overview.payouts.pending.toString(),
      icon: FaExchangeAlt,
      color: 'red',
      subtitle: formatMoney(overview.payouts.totalAmount),
      change: '-5%',
      changeType: 'decrease' as const
    }
  ] : [];

  const quickActions = [
    {
      title: 'Nova Empresa',
      description: 'Cadastrar nova empresa parceira',
      icon: FaBuilding,
      color: 'blue',
      href: '/companies'
    },
    {
      title: 'Novo Motorista',
      description: 'Adicionar motorista ao sistema',
      icon: FaUserTie,
      color: 'green',
      href: '/drivers'
    },
    {
      title: 'Simular Preço',
      description: 'Calcular valor de corrida',
      icon: FaChartLine,
      color: 'purple',
      href: '/simulation'
    },
    {
      title: 'Ver Relatórios',
      description: 'Acessar relatórios detalhados',
      icon: FaFileAlt,
      color: 'orange',
      href: '/reports'
    }
  ];

  const recentActivities = [
    {
      type: 'ride',
      message: 'Nova corrida criada por Empresa ABC',
      time: '2 min atrás',
      icon: FaCar,
      color: 'blue'
    },
    {
      type: 'company',
      message: 'Empresa XYZ foi aprovada',
      time: '15 min atrás',
      icon: FaBuilding,
      color: 'green'
    },
    {
      type: 'payout',
      message: 'Pagamento de R$ 1.250,00 processado',
      time: '1 hora atrás',
      icon: FaMoneyBillWave,
      color: 'emerald'
    },
    {
      type: 'driver',
      message: 'Novo motorista cadastrado',
      time: '2 horas atrás',
      icon: FaUserTie,
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrativo</h1>
          <p className="text-gray-600 mt-1">Visão geral do sistema de guincho</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <FaPlus /> Nova Corrida
          </button>
          <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <FaCog /> Configurações
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.subtitle}</p>
              </div>
              <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                <stat.icon className={`text-xl text-${stat.color}-600`} />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">vs mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className={`p-2 rounded-lg bg-${action.color}-100 w-fit mb-3`}>
                  <action.icon className={`text-${action.color}-600`} />
                </div>
                <h3 className="font-medium text-gray-900">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Atividades Recentes</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`p-2 rounded-full bg-${activity.color}-100`}>
                  <activity.icon className={`text-sm text-${activity.color}-600`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700">
            Ver todas as atividades →
          </button>
        </div>
      </div>

      {/* Performance Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Corridas por Categoria</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Guincho Leve</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <span className="text-sm font-medium">65%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Guincho Pesado</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
                <span className="text-sm font-medium">25%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Guincho Especializado</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                </div>
                <span className="text-sm font-medium">10%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Status das Corridas</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Concluídas</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
                <span className="text-sm font-medium">80%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Em Andamento</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                </div>
                <span className="text-sm font-medium">15%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Canceladas</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-red-600 h-2 rounded-full" style={{ width: '5%' }}></div>
                </div>
                <span className="text-sm font-medium">5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
