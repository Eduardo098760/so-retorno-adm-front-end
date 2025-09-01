'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type PlanoFinanceiro = {
  id: string;
  nome: string;
  descricao: string;
  takeRateBase: number;
  ativo: boolean;
  criadoEm: string;
  empresasCobertas: number;
};

export default function PlanosFinanceirosPage() {
  const { user } = useAuth();
  const isSuperAdmin = canAccess(user?.role || 'USUARIO_COMUM', 'manage_system_settings');
  
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    takeRateBase: 0
  });

  // Mock data para planos financeiros
  const planosMock: PlanoFinanceiro[] = [
    {
      id: '1',
      nome: 'Plano São Paulo Capital',
      descricao: 'Take rates específicos para a região metropolitana de São Paulo',
      takeRateBase: 15,
      ativo: true,
      criadoEm: '2024-01-15',
      empresasCobertas: 45
    },
    {
      id: '2',
      nome: 'Plano Interior',
      descricao: 'Take rates para cidades do interior',
      takeRateBase: 12,
      ativo: true,
      criadoEm: '2024-02-01',
      empresasCobertas: 78
    }
  ];

  const [planos] = useState(planosMock);

  if (!isSuperAdmin) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Apenas SuperAdmin pode gerenciar planos financeiros.</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForm(false);
    setForm({ nome: '', descricao: '', takeRateBase: 0 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Planos Financeiros</h1>
          <p className="text-gray-600">Configure take rates e regras de cobrança</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Novo Plano
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Total de Planos</h3>
          <p className="text-3xl font-bold text-blue-600">{planos.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Planos Ativos</h3>
          <p className="text-3xl font-bold text-green-600">
            {planos.filter(p => p.ativo).length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Empresas Cobertas</h3>
          <p className="text-3xl font-bold text-purple-600">
            {planos.reduce((acc, p) => acc + p.empresasCobertas, 0)}
          </p>
        </div>
      </div>

      {/* Lista de Planos */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Planos Cadastrados</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {planos.map((plano) => (
            <div key={plano.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-medium text-gray-900">{plano.nome}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      plano.ativo 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {plano.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{plano.descricao}</p>
                  <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                    <span>Take Rate Base: {plano.takeRateBase}%</span>
                    <span>Empresas: {plano.empresasCobertas}</span>
                    <span>Criado em: {new Date(plano.criadoEm).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Formulário */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Novo Plano</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Plano
                </label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => setForm({...form, nome: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descrição
                </label>
                <textarea
                  value={form.descricao}
                  onChange={(e) => setForm({...form, descricao: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Take Rate Base (%)
                </label>
                <input
                  type="number"
                  value={form.takeRateBase}
                  onChange={(e) => setForm({...form, takeRateBase: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  max="100"
                  step="0.1"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setForm({ nome: '', descricao: '', takeRateBase: 0 });
                  }}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Criar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
