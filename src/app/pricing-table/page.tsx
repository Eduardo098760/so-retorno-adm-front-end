'use client';

import { useState, useEffect } from 'react';
import { FaTags, FaPlus, FaEdit, FaTrash, FaTruck, FaSearch, FaSync } from 'react-icons/fa';
import { useCategories } from '@/contexts/AppContext';
import { categoryService, Category } from '@/services/backend';
import { ButtonLoading } from '@/components/Loading';

export default function PricingTablePage() {
  const { categories: globalCategories, loading: globalLoading, error: globalError, isOnline } = useCategories();
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [updating, setUpdating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    basePrice: '',
    pricePerKm: '',
    includedKm: '60'
  });
  const [submitLoading, setSubmitLoading] = useState(false);

  // Sincronizar com dados globais
  useEffect(() => {
    setCategories(globalCategories);
  }, [globalCategories]);

  // Recarregar dados específicos se necessário
  const refreshCategories = async () => {
    if (!isOnline) return;
    
    try {
      setUpdating(true);
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Erro ao recarregar categorias:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleStatusChange = async (categoryId: string, newStatus: boolean) => {
    try {
      await categoryService.update(categoryId, { active: newStatus });
      setCategories(categories.map(category => 
        category.id === categoryId 
          ? { ...category, active: newStatus }
          : category
      ));
    } catch (err) {
      console.error('Erro ao atualizar categoria:', err);
      alert('Erro ao atualizar categoria');
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    if (!confirm('Tem certeza que deseja excluir esta categoria?')) return;
    
    try {
      await categoryService.delete(categoryId);
      setCategories(categories.filter(category => category.id !== categoryId));
    } catch (err) {
      console.error('Erro ao excluir categoria:', err);
      alert('Erro ao excluir categoria');
    }
  };

  const handleSubmitCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      alert('Não é possível cadastrar categorias no modo offline');
      return;
    }

    setSubmitLoading(true);
    try {
      const newCategory = await categoryService.create({
        name: formData.name,
        description: formData.description,
        basePrice: parseFloat(formData.basePrice),
        pricePerKm: parseFloat(formData.pricePerKm),
        includedKm: parseInt(formData.includedKm),
        active: true
      });

      setCategories([...categories, newCategory]);
      setShowModal(false);
      setFormData({
        name: '',
        description: '',
        basePrice: '',
        pricePerKm: '',
        includedKm: '60'
      });
      alert('Categoria cadastrada com sucesso!');
    } catch (err) {
      console.error('Erro ao cadastrar categoria:', err);
      alert('Erro ao cadastrar categoria. Verifique se o backend está rodando na porta 3002.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const calculateSamplePrice = (category: Category, distance: number = 60) => {
    const extraKm = Math.max(0, distance - category.includedKm);
    return category.basePrice + (extraKm * category.pricePerKm);
  };

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Loading é gerenciado pelo GlobalLoading
  if (globalLoading && categories.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FaTags className="text-blue-600" />
            Tabela de Preços
            {!isOnline && <span className="text-red-500 text-sm">(Offline)</span>}
          </h1>
          <p className="text-gray-600 mt-1">Gerencie categorias de guincho e seus preços</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={refreshCategories}
            disabled={updating || !isOnline}
            className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaSync className={updating ? 'animate-spin' : ''} />
            {updating ? 'Atualizando...' : 'Atualizar'}
          </button>
          <button 
            onClick={() => setShowModal(true)}
            disabled={!isOnline}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            title={!isOnline ? 'Cadastro não disponível offline' : 'Cadastrar nova categoria'}
          >
            <FaPlus /> Nova Categoria
          </button>
        </div>
      </div>

      {/* Informações importantes */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Regra de Negócio
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p className="mb-2">O cálculo do preço é baseado na <strong>distância total percorrida pelo guincho</strong>:</p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Base até Origem:</strong> Onde está o guincho até onde está o carro</li>
                <li><strong>Origem até Destino:</strong> Onde está o carro até onde vai ser levado</li>
                <li><strong>Destino até Base:</strong> Onde foi entregue o carro até a base</li>
              </ul>
              <p className="mt-2">Cada categoria inclui <strong>40 km gratuitos</strong>, cobrando apenas o excedente.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de pesquisa */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Pesquisar por nome ou descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Grid de categorias */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.id} className={`bg-white rounded-lg shadow-md overflow-hidden border-2 ${
            category.active ? 'border-green-200' : 'border-red-200'
          }`}>
            <div className={`p-4 ${
              category.active ? 'bg-green-50' : 'bg-red-50'
            }`}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <FaTruck className={`text-xl ${
                    category.active ? 'text-green-600' : 'text-red-600'
                  }`} />
                  <h3 className="font-bold text-lg text-gray-900">{category.name}</h3>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  category.active 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {category.active ? 'Ativa' : 'Inativa'}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{category.description}</p>
            </div>

            <div className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Valor base:</span>
                  <span className="font-semibold text-green-600">{formatMoney(category.basePrice)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Por km extra:</span>
                  <span className="font-semibold text-blue-600">{formatMoney(category.pricePerKm)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Km inclusos:</span>
                  <span className="font-semibold text-purple-600">{category.includedKm} km</span>
                </div>
                
                <div className="border-t pt-3 mt-3">
                  <div className="text-xs text-gray-500 mb-1">Exemplo (60 km total):</div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total:</span>
                    <span className="font-bold text-lg text-orange-600">
                      {formatMoney(calculateSamplePrice(category, 60))}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">
                    Base: {formatMoney(category.basePrice)} + 
                    {20} km × {formatMoney(category.pricePerKm)} = 
                    {formatMoney(20 * category.pricePerKm)}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button 
                  onClick={() => handleStatusChange(category.id, !category.active)}
                  className={`flex-1 px-3 py-2 rounded text-sm font-medium ${
                    category.active 
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {category.active ? 'Desativar' : 'Ativar'}
                </button>
                <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200">
                  <FaEdit />
                </button>
                <button 
                  onClick={() => handleDeleteCategory(category.id)}
                  className="px-3 py-2 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200"
                >
                  <FaTrash />
                </button>
              </div>

              <div className="text-xs text-gray-400 mt-2">
                Criada em: {new Date(category.createdAt).toLocaleDateString('pt-BR')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12">
          <FaTags className="mx-auto text-4xl text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma categoria encontrada</h3>
          <p className="text-gray-500">
            {categories.length === 0 
              ? 'Comece criando sua primeira categoria de guincho'
              : 'Tente ajustar sua pesquisa'
            }
          </p>
        </div>
      )}

      {/* Resumo das regras */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Como funciona o cálculo:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-blue-600 font-bold">1</span>
            </div>
            <h4 className="font-medium mb-1">Distância Total</h4>
            <p className="text-sm text-gray-600">Base → Origem → Destino → Base</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-bold">2</span>
            </div>
            <h4 className="font-medium mb-1">40 km Inclusos</h4>
            <p className="text-sm text-gray-600">Sempre incluídos no valor base</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-orange-600 font-bold">3</span>
            </div>
            <h4 className="font-medium mb-1">Km Excedente</h4>
            <p className="text-sm text-gray-600">Cobrança por km adicional</p>
          </div>
        </div>
      </div>

      {/* Modal de Cadastro */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Cadastrar Nova Categoria</h3>
              
              <form onSubmit={handleSubmitCategory} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome da Categoria *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Ex: Guincho Leve"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                    placeholder="Descrição da categoria e tipo de veículo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preço Base (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.basePrice}
                    onChange={(e) => setFormData({...formData, basePrice: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="150.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preço por Km (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.pricePerKm}
                    onChange={(e) => setFormData({...formData, pricePerKm: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="3.50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Km Inclusos *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.includedKm}
                    onChange={(e) => setFormData({...formData, includedKm: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="60"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center"
                  >
                    {submitLoading ? <ButtonLoading /> : 'Cadastrar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
