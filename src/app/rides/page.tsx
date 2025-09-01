'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type Ride = {
  id: string;
  clientName: string;
  driverName: string;
  origin: string;
  destination: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  price: number;
  distance: number;
  createdAt: string;
  completedAt?: string;
};

const mockRides: Ride[] = [
  {
    id: '1',
    clientName: 'João Silva',
    driverName: 'Carlos Santos',
    origin: 'Av. Paulista, 100',
    destination: 'Rua Augusta, 500',
    status: 'completed',
    price: 85.50,
    distance: 15.2,
    createdAt: '2024-08-29T10:30:00',
    completedAt: '2024-08-29T11:15:00'
  },
  {
    id: '2',
    clientName: 'Maria Costa',
    driverName: 'Pedro Lima',
    origin: 'Centro, São Paulo',
    destination: 'Vila Madalena',
    status: 'in_progress',
    price: 120.00,
    distance: 22.5,
    createdAt: '2024-08-29T14:20:00'
  },
  {
    id: '3',
    clientName: 'Ana Oliveira',
    driverName: 'José Ferreira',
    origin: 'Moema',
    destination: 'Ipiranga',
    status: 'pending',
    price: 95.00,
    distance: 18.3,
    createdAt: '2024-08-29T15:45:00'
  }
];

export default function RidesPage() {
  const { user } = useAuth();
  const [rides] = useState<Ride[]>(mockRides);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const canViewRides = canAccess(user?.role || 'USUARIO_COMUM', 'view_company_reports');

  if (!canViewRides) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Você não tem permissão para ver esta página.</p>
      </div>
    );
  }

  const filteredRides = rides.filter(ride => {
    const matchesSearch = ride.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ride.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ride.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ride.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || ride.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendente';
      case 'accepted': return 'Aceita';
      case 'in_progress': return 'Em Andamento';
      case 'completed': return 'Concluída';
      case 'cancelled': return 'Cancelada';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Corridas</h1>
          <p className="text-gray-600">Gerencie todas as corridas da plataforma</p>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Total</h3>
          <p className="text-3xl font-bold text-blue-600">{rides.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Concluídas</h3>
          <p className="text-3xl font-bold text-green-600">
            {rides.filter(r => r.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Em Andamento</h3>
          <p className="text-3xl font-bold text-purple-600">
            {rides.filter(r => r.status === 'in_progress').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Faturamento</h3>
          <p className="text-3xl font-bold text-orange-600">
            R$ {rides.filter(r => r.status === 'completed').reduce((acc, r) => acc + r.price, 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Buscar por cliente, motorista ou endereço..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todos os Status</option>
            <option value="pending">Pendente</option>
            <option value="accepted">Aceita</option>
            <option value="in_progress">Em Andamento</option>
            <option value="completed">Concluída</option>
            <option value="cancelled">Cancelada</option>
          </select>
        </div>
      </div>

      {/* Lista de corridas */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Corrida
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Motorista
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trajeto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRides.map((ride) => (
              <tr key={ride.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">#{ride.id}</div>
                  <div className="text-sm text-gray-500">
                    {new Date(ride.createdAt).toLocaleDateString('pt-BR')} às{' '}
                    {new Date(ride.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{ride.clientName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{ride.driverName}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    <div className="font-medium">De: {ride.origin}</div>
                    <div>Para: {ride.destination}</div>
                    <div className="text-gray-500">{ride.distance} km</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ride.status)}`}>
                    {getStatusText(ride.status)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">R$ {ride.price.toFixed(2)}</div>
                  {ride.completedAt && (
                    <div className="text-sm text-gray-500">
                      Concluída às {new Date(ride.completedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-2">Ver</button>
                  <button className="text-yellow-600 hover:text-yellow-900">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
