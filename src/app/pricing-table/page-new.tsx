'use client';

import { useState, useEffect } from 'react';
import { FaTags, FaPlus, FaEdit, FaTrash, FaTruck, FaSearch } from 'react-icons/fa';
import { categoryService, Category } from '@/services/backend';

export default function PricingTablePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getAll();
      setCategories(data);
      setError(null);
    } catch (err) {
      console.error('Erro ao carregar categorias:', err);
      setError('Erro ao carregar categorias. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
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
              onClick={loadCategories}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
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
          </h1>
          <p className="text-gray-600 mt-1">Gerencie categorias de guincho e seus preços</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <FaPlus /> Nova Categoria
        </button>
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
    </div>
  );
}
