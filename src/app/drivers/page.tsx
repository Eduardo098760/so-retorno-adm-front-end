'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { PageLoading } from '../../components/Loading';

type Driver = {
  id: string;
  name: string;
  email: string;
  phone: string;
  cnhNumber: string;
  towTruckType: 'leve' | 'pesado' | 'plataforma' | 'munck';
  status: 'active' | 'inactive';
  rating: number;
  createdAt: string;
};

type DriverForm = Omit<Driver, 'id' | 'rating' | 'createdAt'>;

export default function Drivers() {
  const [showForm, setShowForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);
  const [form, setForm] = useState<DriverForm>({
    name: '',
    email: '',
    phone: '',
    cnhNumber: '',
    towTruckType: 'leve',
    status: 'active'
  });

  const queryClient = useQueryClient();

  const { data: drivers = [], isLoading } = useQuery<Driver[]>({
    queryKey: ['drivers'],
    queryFn: async () => {
      const res = await api.get('/admin/drivers');
      return res.data;
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: DriverForm) => {
      const res = await api.post('/admin/drivers', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      resetForm();
      alert('Motorista cadastrado com sucesso!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Erro ao cadastrar motorista');
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: DriverForm }) => {
      const res = await api.put(`/admin/drivers/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      resetForm();
      alert('Motorista atualizado com sucesso!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Erro ao atualizar motorista');
    }
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await api.patch(`/admin/drivers/${id}/status`, { status });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      alert('Status do motorista atualizado!');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/admin/drivers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      alert('Motorista removido com sucesso!');
    }
  });

  function resetForm() {
    setForm({
      name: '',
      email: '',
      phone: '',
      cnhNumber: '',
      towTruckType: 'leve',
      status: 'active'
    });
    setShowForm(false);
    setEditingDriver(null);
  }

  function startEdit(driver: Driver) {
    setEditingDriver(driver);
    setForm({
      name: driver.name,
      email: driver.email,
      phone: driver.phone,
      cnhNumber: driver.cnhNumber,
      towTruckType: driver.towTruckType,
      status: driver.status
    });
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingDriver) {
      updateMutation.mutate({ id: editingDriver.id, data: form });
    } else {
      createMutation.mutate(form);
    }
  }

  function toggleStatus(driver: Driver) {
    const newStatus = driver.status === 'active' ? 'inactive' : 'active';
    statusMutation.mutate({ id: driver.id, status: newStatus });
  }

  function handleDelete(driver: Driver) {
    if (confirm(`Tem certeza que deseja remover o motorista ${driver.name}?`)) {
      deleteMutation.mutate(driver.id);
    }
  }

  if (isLoading) return <PageLoading />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Motoristas</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Adicionar Motorista
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingDriver ? 'Editar Motorista' : 'Novo Motorista'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
              <input
                type="tel"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CNH</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.cnhNumber}
                onChange={(e) => setForm({ ...form, cnhNumber: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Guincho</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.towTruckType}
                onChange={(e) => setForm({ ...form, towTruckType: e.target.value as any })}
              >
                <option value="leve">Leve</option>
                <option value="pesado">Pesado</option>
                <option value="plataforma">Plataforma</option>
                <option value="munck">Munck</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as any })}
              >
                <option value="active">Ativo</option>
                <option value="inactive">Inativo</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {(createMutation.isPending || updateMutation.isPending) ? 'Salvando...' : 'Salvar'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 text-left">Nome</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Telefone</th>
              <th className="p-3 text-left">Tipo Guincho</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Avaliação</th>
              <th className="p-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id} className="border-t">
                <td className="p-3">{driver.name}</td>
                <td className="p-3">{driver.email}</td>
                <td className="p-3">{driver.phone}</td>
                <td className="p-3">{driver.towTruckType}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    driver.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {driver.status === 'active' ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="p-3">{driver.rating.toFixed(1)}⭐</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(driver)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => toggleStatus(driver)}
                      className={`px-2 py-1 rounded text-sm text-white ${
                        driver.status === 'active' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
                      }`}
                    >
                      {driver.status === 'active' ? 'Desativar' : 'Ativar'}
                    </button>
                    <button
                      onClick={() => handleDelete(driver)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
