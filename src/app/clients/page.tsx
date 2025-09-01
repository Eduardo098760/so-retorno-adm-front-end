'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'suspended';
  totalRides: number;
  totalSpent: number;
  lastRide: string;
  createdAt: string;
};

const mockClients: Client[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@empresa.com',
    phone: '(11) 99999-1111',
    company: 'Tech Corp',
    status: 'active',
    totalRides: 45,
    totalSpent: 1250.80,
    lastRide: '2024-08-28T14:30:00',
    createdAt: '2024-01-15T10:00:00'
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@startup.com',
    phone: '(11) 88888-2222',
    company: 'Startup Inc',
    status: 'active',
    totalRides: 32,
    totalSpent: 890.50,
    lastRide: '2024-08-27T16:45:00',
    createdAt: '2024-02-10T14:30:00'
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    email: 'carlos@consultoria.com',
    phone: '(11) 77777-3333',
    company: 'Consultoria Ltda',
    status: 'inactive',
    totalRides: 18,
    totalSpent: 520.25,
    lastRide: '2024-08-20T11:20:00',
    createdAt: '2024-03-05T09:15:00'
  },
  {
    id: '4',
    name: 'Ana Costa',
    email: 'ana@design.com',
    phone: '(11) 66666-4444',
    company: 'Design Studio',
    status: 'suspended',
    totalRides: 8,
    totalSpent: 245.75,
    lastRide: '2024-08-15T13:10:00',
    createdAt: '2024-04-12T16:45:00'
  },
  {
    id: '5',
    name: 'Pedro Ferreira',
    email: 'pedro@ecommerce.com',
    phone: '(11) 55555-5555',
    company: 'E-commerce Brasil',
    status: 'active',
    totalRides: 67,
    totalSpent: 2150.40,
    lastRide: '2024-08-29T08:15:00',
    createdAt: '2024-01-08T11:30:00'
  }
];

export default function ClientsPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const canViewClients = canAccess(user?.role || 'USUARIO_COMUM', 'view_company_clients');

  if (!canViewClients) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Você não tem permissão para ver esta página.</p>
      </div>
    );
  }

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-yellow-600 bg-yellow-100';
      case 'suspended': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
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

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Gerenciar Clientes</h1>
        <p className="text-gray-600">Visualize e gerencie os clientes da sua empresa</p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar Cliente
            </label>
            <input
              type="text"
              placeholder="Nome, email ou empresa..."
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
              <option value="active">Ativo</option>
              <option value="inactive">Inativo</option>
              <option value="suspended">Suspenso</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Adicionar Cliente
            </button>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Total de Clientes</h3>
          <p className="text-3xl font-bold text-gray-900">{mockClients.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Clientes Ativos</h3>
          <p className="text-3xl font-bold text-green-600">
            {mockClients.filter(c => c.status === 'active').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Total de Corridas</h3>
          <p className="text-3xl font-bold text-blue-600">
            {mockClients.reduce((acc, c) => acc + c.totalRides, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Receita Total</h3>
          <p className="text-3xl font-bold text-purple-600">
            {formatCurrency(mockClients.reduce((acc, c) => acc + c.totalSpent, 0))}
          </p>
        </div>
      </div>

      {/* Tabela de Clientes */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Empresa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Corridas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Gasto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Última Corrida
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{client.name}</div>
                      <div className="text-sm text-gray-500">{client.email}</div>
                      <div className="text-sm text-gray-500">{client.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{client.company}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(client.status)}`}>
                      {client.status === 'active' ? 'Ativo' : 
                       client.status === 'inactive' ? 'Inativo' : 'Suspenso'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {client.totalRides}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(client.totalSpent)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(client.lastRide)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      Ver Detalhes
                    </button>
                    <button className="text-green-600 hover:text-green-900">
                      Editar
                    </button>
                    {client.status === 'active' ? (
                      <button className="text-red-600 hover:text-red-900">
                        Suspender
                      </button>
                    ) : (
                      <button className="text-green-600 hover:text-green-900">
                        Ativar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredClients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum cliente encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
}
