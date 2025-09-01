'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type Payout = {
  id: string;
  driverId: string;
  driverName: string;
  amount: number;
  period: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestDate: string;
  processedDate?: string;
  totalRides: number;
  commission: number;
  fees: number;
};

const mockPayouts: Payout[] = [
  {
    id: '1',
    driverId: 'driver1',
    driverName: 'Carlos Santos',
    amount: 1250.80,
    period: 'Agosto 2024 - Semana 4',
    status: 'completed',
    requestDate: '2024-08-26T10:00:00',
    processedDate: '2024-08-27T14:30:00',
    totalRides: 45,
    commission: 375.24,
    fees: 62.54
  },
  {
    id: '2',
    driverId: 'driver2',
    driverName: 'João Silva',
    amount: 890.50,
    period: 'Agosto 2024 - Semana 4',
    status: 'processing',
    requestDate: '2024-08-28T09:15:00',
    totalRides: 32,
    commission: 267.15,
    fees: 44.53
  },
  {
    id: '3',
    driverId: 'driver3',
    driverName: 'Maria Oliveira',
    amount: 1450.25,
    period: 'Agosto 2024 - Semana 4',
    status: 'pending',
    requestDate: '2024-08-29T08:30:00',
    totalRides: 52,
    commission: 435.08,
    fees: 72.51
  },
  {
    id: '4',
    driverId: 'driver4',
    driverName: 'Pedro Costa',
    amount: 756.40,
    period: 'Agosto 2024 - Semana 3',
    status: 'failed',
    requestDate: '2024-08-19T16:45:00',
    totalRides: 28,
    commission: 226.92,
    fees: 37.82
  }
];

export default function PayoutsPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [periodFilter, setPeriodFilter] = useState<string>('all');

  const canViewPayouts = canAccess(user?.role || 'USUARIO_COMUM', 'view_company_finance');

  if (!canViewPayouts) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Você não tem permissão para ver esta página.</p>
      </div>
    );
  }

  const filteredPayouts = mockPayouts.filter(payout => {
    const matchesSearch = payout.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payout.period.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payout.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Concluído';
      case 'processing': return 'Processando';
      case 'pending': return 'Pendente';
      case 'failed': return 'Falhou';
      default: return status;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  const totalPending = mockPayouts
    .filter(p => p.status === 'pending')
    .reduce((acc, p) => acc + p.amount, 0);

  const totalProcessing = mockPayouts
    .filter(p => p.status === 'processing')
    .reduce((acc, p) => acc + p.amount, 0);

  const totalCompleted = mockPayouts
    .filter(p => p.status === 'completed')
    .reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Pagamentos para Motoristas</h1>
        <p className="text-gray-600">Gerencie os pagamentos e comissões dos motoristas</p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Pendentes</h3>
          <p className="text-3xl font-bold text-yellow-600">{formatCurrency(totalPending)}</p>
          <p className="text-sm text-gray-500 mt-1">
            {mockPayouts.filter(p => p.status === 'pending').length} pagamentos
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Processando</h3>
          <p className="text-3xl font-bold text-blue-600">{formatCurrency(totalProcessing)}</p>
          <p className="text-sm text-gray-500 mt-1">
            {mockPayouts.filter(p => p.status === 'processing').length} pagamentos
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Concluídos</h3>
          <p className="text-3xl font-bold text-green-600">{formatCurrency(totalCompleted)}</p>
          <p className="text-sm text-gray-500 mt-1">
            {mockPayouts.filter(p => p.status === 'completed').length} pagamentos
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Total Geral</h3>
          <p className="text-3xl font-bold text-purple-600">
            {formatCurrency(mockPayouts.reduce((acc, p) => acc + p.amount, 0))}
          </p>
          <p className="text-sm text-gray-500 mt-1">{mockPayouts.length} pagamentos</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <input
              type="text"
              placeholder="Motorista ou período..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos os Status</option>
              <option value="pending">Pendente</option>
              <option value="processing">Processando</option>
              <option value="completed">Concluído</option>
              <option value="failed">Falhou</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
              Processar Pendentes
            </button>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Exportar Relatório
            </button>
          </div>
        </div>
      </div>

      {/* Tabela de Pagamentos */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Motorista
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Período
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Corridas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Valor Bruto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Comissão
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Solicitação
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPayouts.map((payout) => (
                <tr key={payout.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{payout.driverName}</div>
                    <div className="text-sm text-gray-500">ID: {payout.driverId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{payout.period}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payout.totalRides}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{formatCurrency(payout.amount)}</div>
                    <div className="text-sm text-gray-500">Taxas: {formatCurrency(payout.fees)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(payout.commission)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(payout.status)}`}>
                      {getStatusText(payout.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>{formatDate(payout.requestDate)}</div>
                    {payout.processedDate && (
                      <div className="text-xs text-green-600">
                        Processado: {formatDate(payout.processedDate)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      Ver Detalhes
                    </button>
                    {payout.status === 'pending' && (
                      <>
                        <button className="text-green-600 hover:text-green-900">
                          Aprovar
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          Rejeitar
                        </button>
                      </>
                    )}
                    {payout.status === 'failed' && (
                      <button className="text-yellow-600 hover:text-yellow-900">
                        Reprocessar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayouts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum pagamento encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
}
