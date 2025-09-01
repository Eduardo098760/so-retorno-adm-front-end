'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type ReportType = 'revenue' | 'rides' | 'drivers' | 'companies' | 'performance';

type ReportFilter = {
  startDate: string;
  endDate: string;
  companyId?: string;
  driverId?: string;
  reportType: ReportType;
};

const mockReportData = {
  revenue: {
    total: 125680.50,
    thisMonth: 38920.30,
    lastMonth: 42150.80,
    growth: -7.6,
    breakdown: [
      { period: 'Janeiro', value: 45230.20 },
      { period: 'Fevereiro', value: 42150.80 },
      { period: 'Março', value: 38299.50 }
    ]
  },
  rides: {
    total: 1254,
    completed: 1189,
    cancelled: 65,
    inProgress: 0,
    averageDistance: 12.5,
    averageDuration: 28,
    breakdown: [
      { status: 'Concluídas', count: 1189, percentage: 94.8 },
      { status: 'Canceladas', count: 65, percentage: 5.2 }
    ]
  },
  drivers: {
    total: 45,
    active: 38,
    inactive: 7,
    averageRating: 4.6,
    topPerformers: [
      { name: 'Carlos Santos', rides: 89, rating: 4.9, revenue: 8950.30 },
      { name: 'João Silva', rides: 76, rating: 4.8, revenue: 7680.50 },
      { name: 'Pedro Costa', rides: 71, rating: 4.7, revenue: 7210.80 }
    ]
  }
};

export default function ReportsPage() {
  const { user } = useAuth();
  const [reportType, setReportType] = useState<ReportType>('revenue');
  const [filters, setFilters] = useState<ReportFilter>({
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    reportType: 'revenue'
  });

  const canViewReports = canAccess(user?.role || 'USUARIO_COMUM', 'view_system_reports');

  if (!canViewReports) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Você não tem permissão para ver esta página.</p>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const generateReport = () => {
    console.log('Gerando relatório...', filters);
    // Aqui seria feita a chamada para API
  };

  const exportReport = (format: 'pdf' | 'excel' | 'csv') => {
    console.log(`Exportando relatório em ${format.toUpperCase()}...`);
    // Aqui seria feita a exportação
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatórios</h1>
        <p className="text-gray-600">Visualize e analise dados da plataforma</p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Relatório
            </label>
            <select
              value={reportType}
              onChange={(e) => {
                const newType = e.target.value as ReportType;
                setReportType(newType);
                setFilters(prev => ({ ...prev, reportType: newType }));
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="revenue">Receita</option>
              <option value="rides">Corridas</option>
              <option value="drivers">Motoristas</option>
              <option value="companies">Empresas</option>
              <option value="performance">Performance</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Inicial
            </label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Final
            </label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={generateReport}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Gerar Relatório
            </button>
          </div>
        </div>
      </div>

      {/* Relatório de Receita */}
      {reportType === 'revenue' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Receita Total</h3>
              <p className="text-3xl font-bold text-gray-900">{formatCurrency(mockReportData.revenue.total)}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Este Mês</h3>
              <p className="text-3xl font-bold text-green-600">{formatCurrency(mockReportData.revenue.thisMonth)}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Mês Anterior</h3>
              <p className="text-3xl font-bold text-gray-600">{formatCurrency(mockReportData.revenue.lastMonth)}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Crescimento</h3>
              <p className={`text-3xl font-bold ${mockReportData.revenue.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercentage(mockReportData.revenue.growth)}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Breakdown Mensal</h3>
            <div className="space-y-3">
              {mockReportData.revenue.breakdown.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{item.period}</span>
                  <span className="text-lg font-bold text-green-600">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Relatório de Corridas */}
      {reportType === 'rides' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total de Corridas</h3>
              <p className="text-3xl font-bold text-gray-900">{mockReportData.rides.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Concluídas</h3>
              <p className="text-3xl font-bold text-green-600">{mockReportData.rides.completed}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Distância Média</h3>
              <p className="text-3xl font-bold text-blue-600">{mockReportData.rides.averageDistance} km</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Duração Média</h3>
              <p className="text-3xl font-bold text-purple-600">{mockReportData.rides.averageDuration} min</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status das Corridas</h3>
            <div className="space-y-3">
              {mockReportData.rides.breakdown.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{item.status}</span>
                  <div className="text-right">
                    <span className="text-lg font-bold">{item.count}</span>
                    <span className="text-sm text-gray-500 ml-2">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Relatório de Motoristas */}
      {reportType === 'drivers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total de Motoristas</h3>
              <p className="text-3xl font-bold text-gray-900">{mockReportData.drivers.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Ativos</h3>
              <p className="text-3xl font-bold text-green-600">{mockReportData.drivers.active}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Inativos</h3>
              <p className="text-3xl font-bold text-red-600">{mockReportData.drivers.inactive}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Avaliação Média</h3>
              <p className="text-3xl font-bold text-yellow-600">{mockReportData.drivers.averageRating}⭐</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Motorista</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Corridas</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avaliação</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receita</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockReportData.drivers.topPerformers.map((driver, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">{driver.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{driver.rides}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{driver.rating}⭐</td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-green-600">
                        {formatCurrency(driver.revenue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Botões de Exportação */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Exportar Relatório</h3>
        <div className="flex space-x-4">
          <button
            onClick={() => exportReport('pdf')}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Exportar PDF
          </button>
          <button
            onClick={() => exportReport('excel')}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            Exportar Excel
          </button>
          <button
            onClick={() => exportReport('csv')}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Exportar CSV
          </button>
        </div>
      </div>
    </div>
  );
}
