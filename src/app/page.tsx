'use client';

import { useState, useEffect } from 'react';
import { 
  FaTruck, 
  FaCalendarCheck, 
  FaDollarSign, 
  FaChartLine,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaUsers,
  FaBuilding,
  FaPlus,
  FaEye
} from 'react-icons/fa';
import { retornosService } from '@/services/retornos';
import { companyService } from '@/services/backend';
import { RetornosStats } from '@/types/retornos';
import { useAuth } from '@/hooks/auth';
import Link from 'next/link';
import { PageLoading } from '../components/Loading';

export default function HomePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<RetornosStats>({
    totalRetornos: 0,
    retornosAtivos: 0,
    totalReservas: 0,
    reservasConfirmadas: 0,
    taxaOcupacao: '0%',
    receitaTotal: 0
  });
  const [companiesStats, setCompaniesStats] = useState({
    total: 0,
    active: 0,
    inactive: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [retornosStats, compStats] = await Promise.all([
        retornosService.getStats().catch(() => ({
          totalRetornos: 0,
          retornosAtivos: 0,
          totalReservas: 0,
          reservasConfirmadas: 0,
          taxaOcupacao: '0%',
          receitaTotal: 0
        })),
        companyService.getStats().catch(() => ({
          total: 0,
          active: 0,
          inactive: 0
        }))
      ]);
      
      setStats(retornosStats);
      setCompaniesStats(compStats);
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const statsCards = [
    {
      title: 'Retornos Ativos',
      value: stats.retornosAtivos,
      total: stats.totalRetornos,
      icon: FaTruck,
      color: 'blue',
      description: 'retornos disponíveis',
      link: '/retornos'
    },
    {
      title: 'Reservas Confirmadas',
      value: stats.reservasConfirmadas,
      total: stats.totalReservas,
      icon: FaCalendarCheck,
      color: 'green',
      description: 'do total de reservas',
      link: '/reservas'
    },
    {
      title: 'Taxa de Ocupação',
      value: stats.taxaOcupacao,
      icon: FaChartLine,
      color: 'purple',
      description: 'das vagas disponíveis'
    },
    {
      title: 'Receita Total',
      value: formatCurrency(stats.receitaTotal),
      icon: FaDollarSign,
      color: 'yellow',
      description: 'em reservas confirmadas'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'bg-blue-500', text: 'text-blue-600', bgLight: 'bg-blue-50' },
      green: { bg: 'bg-green-500', text: 'text-green-600', bgLight: 'bg-green-50' },
      purple: { bg: 'bg-purple-500', text: 'text-purple-600', bgLight: 'bg-purple-50' },
      yellow: { bg: 'bg-yellow-500', text: 'text-yellow-600', bgLight: 'bg-yellow-50' },
      red: { bg: 'bg-red-500', text: 'text-red-600', bgLight: 'bg-red-50' }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  if (loading) {
    return <PageLoading />;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard - Marketplace de Retornos
        </h1>
        <p className="text-gray-600 mt-2">
          Bem-vindo, {user?.name || 'Usuário'}! Acompanhe o desempenho dos seus retornos planejados.
        </p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => {
          const colorClasses = getColorClasses(card.color);
          const Icon = card.icon;
          
          const CardContent = (
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses.bgLight}`}>
                  <Icon className={`text-xl ${colorClasses.text}`} />
                </div>
                {card.total && (
                  <span className="text-sm text-gray-500">
                    {card.value}/{card.total}
                  </span>
                )}
              </div>
              
              <div className="mb-2">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  {card.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {typeof card.value === 'string' ? card.value : card.value.toLocaleString()}
                </p>
              </div>
              
              <p className="text-sm text-gray-600">{card.description}</p>
            </div>
          );

          return card.link ? (
            <Link key={index} href={card.link}>
              {CardContent}
            </Link>
          ) : (
            <div key={index}>
              {CardContent}
            </div>
          );
        })}
      </div>

      {/* Seção de Ações Rápidas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Ações Principais */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaTruck className="text-blue-600" />
            Ações Rápidas
          </h2>
          
          <div className="space-y-3">
            <Link href="/retornos" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg flex items-center gap-3 transition-colors">
              <FaTruck />
              <span>Criar Novo Retorno</span>
            </Link>
            
            <Link href="/reservas" className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg flex items-center gap-3 transition-colors">
              <FaCalendarCheck />
              <span>Ver Reservas Pendentes</span>
            </Link>
            
            <Link href="/retornos" className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg flex items-center gap-3 transition-colors">
              <FaWhatsapp />
              <span>Publicar no WhatsApp</span>
            </Link>
          </div>
        </div>

        {/* Resumo do Sistema */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaBuilding className="text-green-600" />
            Resumo do Sistema
          </h2>
          
          <div className="space-y-4">
            <Link href="/companies" className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <FaBuilding className="text-blue-600" />
                <span className="font-medium">Empresas Parceiras</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-blue-600">
                  {companiesStats.active}/{companiesStats.total}
                </span>
                <FaEye className="text-gray-400" />
              </div>
            </Link>
            
            <Link href="/retornos" className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <FaTruck className="text-green-600" />
                <span className="font-medium">Retornos Publicados</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-green-600">
                  {stats.totalRetornos}
                </span>
                <FaEye className="text-gray-400" />
              </div>
            </Link>
            
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FaUsers className="text-purple-600" />
                <span className="font-medium">Taxa de Sucesso</span>
              </div>
              <span className="text-xl font-bold text-purple-600">
                {stats.totalReservas > 0 
                  ? Math.round((stats.reservasConfirmadas / stats.totalReservas) * 100)
                  : 0
                }%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Próximos Retornos */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FaMapMarkerAlt className="text-red-600" />
          Próximos Retornos
        </h2>
        
        <div className="text-center py-8 text-gray-500">
          <FaTruck className="mx-auto text-4xl mb-3 text-gray-300" />
          <p>Seus próximos retornos aparecerão aqui</p>
          <p className="text-sm mt-2">
            <Link href="/retornos" className="text-blue-600 hover:text-blue-800">
              Criar seu primeiro retorno →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
