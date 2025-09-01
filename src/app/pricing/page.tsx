'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';
import {
  FaTags,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTruck,
  FaCalculator,
  FaMoneyBillWave
} from 'react-icons/fa';
import { categorias, CategoriaGuincho } from '@/types/guincho';
import { FormatadorUtils } from '@/services/calculadora';

export default function PricingPage() {
  const { user } = useAuth();
  
  const [categoriasState, setCategoriasState] = useState<CategoriaGuincho[]>(categorias);
  const [showModal, setShowModal] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<CategoriaGuincho | null>(null);
  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    valorSaida: 0,
    valorPorKm: 0,
    kmIncluso: 40,
    ativo: true
  });

  const podeGerenciar = canAccess(user?.role || 'USUARIO_COMUM', 'manage_system_settings');
  const podeVer = canAccess(user?.role || 'USUARIO_COMUM', 'view_dashboard');

  if (!podeVer) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <FaTags className="mx-auto text-6xl text-red-500 mb-4" />
          <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
          <p className="text-gray-600 mt-2">Você não tem permissão para ver os preços.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategoria) {
      setCategoriasState(categoriasState.map(c => 
        c.id === editingCategoria.id 
          ? { ...c, ...form }
          : c
      ));
    } else {
      const novaCategoria: CategoriaGuincho = {
        ...form,
        id: Date.now().toString()
      };
      setCategoriasState([...categoriasState, novaCategoria]);
    }
    
    setShowModal(false);
    setEditingCategoria(null);
    setForm({
      nome: '',
      descricao: '',
      valorSaida: 0,
      valorPorKm: 0,
      kmIncluso: 40,
      ativo: true
    });
  };

  const handleEdit = (categoria: CategoriaGuincho) => {
    setEditingCategoria(categoria);
    setForm({
      nome: categoria.nome,
      descricao: categoria.descricao,
      valorSaida: categoria.valorSaida,
      valorPorKm: categoria.valorPorKm,
      kmIncluso: categoria.kmIncluso,
      ativo: categoria.ativo
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta categoria?')) {
      setCategoriasState(categoriasState.filter(c => c.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setCategoriasState(categoriasState.map(c => 
      c.id === id ? { ...c, ativo: !c.ativo } : c
    ));
  };

  const openCreateModal = () => {
    setEditingCategoria(null);
    setForm({
      nome: '',
      descricao: '',
      valorSaida: 0,
      valorPorKm: 0,
      kmIncluso: 40,
      ativo: true
    });
    setShowModal(true);
  };

  // Calcular exemplos de preços para diferentes distâncias
  const calcularExemplo = (categoria: CategoriaGuincho, distancia: number) => {
    if (distancia <= categoria.kmIncluso) {
      return categoria.valorSaida;
    }
    const excedente = distancia - categoria.kmIncluso;
    return categoria.valorSaida + excedente * categoria.valorPorKm;
  };

  const distanciasExemplo = [40, 80, 120, 200];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FaTags className="text-purple-600" />
            Tabela de Preços
          </h1>
          <p className="text-gray-600 mt-1">
            Gerencie as categorias de guincho e suas regras de preço
          </p>
        </div>
        {podeGerenciar && (
          <button
            onClick={openCreateModal}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <FaPlus /> Nova Categoria
          </button>
        )}
      </div>

      {/* Explicação da Regra de Negócio */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
          <FaCalculator className="text-blue-600" />
          Como Funciona o Cálculo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div className="space-y-2">
            <h3 className="font-medium">🚛 Valor Base (até {categorias[0]?.kmIncluso || 40}km)</h3>
            <p>Cada categoria tem um valor fixo que cobre a saída da base até {categorias[0]?.kmIncluso || 40}km de percurso total.</p>
            
            <h3 className="font-medium mt-3">📏 Cálculo da Distância</h3>
            <p>Base → Origem + Origem → Destino + Destino → Base</p>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">💰 Valor por Km Excedente</h3>
            <p>Quando passar de {categorias[0]?.kmIncluso || 40}km total, cada km adicional é cobrado conforme a categoria.</p>
            
            <h3 className="font-medium mt-3">🧮 Fórmula</h3>
            <p className="font-mono bg-blue-100 p-2 rounded">
              Total = Valor Base + (Km Excedente × Valor/Km)
            </p>
          </div>
        </div>
      </div>

      {/* Cards das Categorias */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoriasState.map((categoria) => (
          <div 
            key={categoria.id} 
            className={`bg-white rounded-lg shadow-md border-2 transition-all ${
              categoria.ativo 
                ? 'border-purple-200 hover:shadow-lg' 
                : 'border-gray-200 opacity-75'
            }`}
          >
            <div className="p-6">
              {/* Header da Categoria */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${
                    categoria.ativo ? 'bg-purple-100' : 'bg-gray-100'
                  }`}>
                    <FaTruck className={`text-xl ${
                      categoria.ativo ? 'text-purple-600' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{categoria.nome}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      categoria.ativo 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {categoria.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                </div>
                
                {podeGerenciar && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEdit(categoria)}
                      className="text-blue-600 hover:text-blue-900 p-1"
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => toggleStatus(categoria.id)}
                      className={`p-1 ${
                        categoria.ativo 
                          ? 'text-yellow-600 hover:text-yellow-900'
                          : 'text-green-600 hover:text-green-900'
                      }`}
                      title={categoria.ativo ? 'Desativar' : 'Ativar'}
                    >
                      {categoria.ativo ? '⏸️' : '▶️'}
                    </button>
                    <button
                      onClick={() => handleDelete(categoria.id)}
                      className="text-red-600 hover:text-red-900 p-1"
                      title="Excluir"
                    >
                      <FaTrash />
                    </button>
                  </div>
                )}
              </div>

              {/* Descrição */}
              <p className="text-gray-600 text-sm mb-4">{categoria.descricao}</p>

              {/* Preços */}
              <div className="space-y-3">
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-green-700">Valor Base (até {categoria.kmIncluso}km)</p>
                  <p className="text-xl font-bold text-green-900">
                    {FormatadorUtils.formatarMoeda(categoria.valorSaida)}
                  </p>
                </div>

                <div className="bg-orange-50 p-3 rounded-lg">
                  <p className="text-sm text-orange-700">Por Km Excedente</p>
                  <p className="text-xl font-bold text-orange-900">
                    {FormatadorUtils.formatarMoeda(categoria.valorPorKm)}/km
                  </p>
                </div>

                {/* Exemplos de Preço */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">Exemplos de preço:</p>
                  <div className="space-y-1 text-xs">
                    {distanciasExemplo.map(distancia => (
                      <div key={distancia} className="flex justify-between">
                        <span>{distancia}km:</span>
                        <span className="font-medium">
                          {FormatadorUtils.formatarMoeda(calcularExemplo(categoria, distancia))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabela Comparativa */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FaMoneyBillWave className="text-green-600" />
          Comparativo de Preços por Distância
        </h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categoria
                </th>
                {distanciasExemplo.map(distancia => (
                  <th key={distancia} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {distancia}km
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categoriasState.filter(cat => cat.ativo).map((categoria) => (
                <tr key={categoria.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FaTruck className="text-purple-600 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{categoria.nome}</div>
                        <div className="text-sm text-gray-500">
                          {FormatadorUtils.formatarMoeda(categoria.valorSaida)} + {FormatadorUtils.formatarMoeda(categoria.valorPorKm)}/km
                        </div>
                      </div>
                    </div>
                  </td>
                  {distanciasExemplo.map(distancia => (
                    <td key={distancia} className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {FormatadorUtils.formatarMoeda(calcularExemplo(categoria, distancia))}
                      </div>
                      {distancia > categoria.kmIncluso && (
                        <div className="text-xs text-gray-500">
                          +{FormatadorUtils.formatarMoeda((distancia - categoria.kmIncluso) * categoria.valorPorKm)} excedente
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4">
            <h2 className="text-xl font-bold mb-4">
              {editingCategoria ? 'Editar Categoria' : 'Nova Categoria'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome da Categoria
                </label>
                <input
                  type="text"
                  required
                  value={form.nome}
                  onChange={(e) => setForm({...form, nome: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Ex: Guincho Leve"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descrição
                </label>
                <textarea
                  required
                  value={form.descricao}
                  onChange={(e) => setForm({...form, descricao: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={2}
                  placeholder="Ex: Para carros de passeio e veículos leves"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Valor Base (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={form.valorSaida}
                    onChange={(e) => setForm({...form, valorSaida: parseFloat(e.target.value) || 0})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="250.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Valor por Km (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={form.valorPorKm}
                    onChange={(e) => setForm({...form, valorPorKm: parseFloat(e.target.value) || 0})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="3.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Km Inclusos
                </label>
                <input
                  type="number"
                  required
                  value={form.kmIncluso}
                  onChange={(e) => setForm({...form, kmIncluso: parseInt(e.target.value) || 40})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="40"
                />
                <p className="text-xs text-gray-500 mt-1">Distância coberta pelo valor base</p>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="ativo"
                  checked={form.ativo}
                  onChange={(e) => setForm({...form, ativo: e.target.checked})}
                  className="mr-2"
                />
                <label htmlFor="ativo" className="text-sm text-gray-700">
                  Categoria ativa
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingCategoria ? 'Atualizar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
