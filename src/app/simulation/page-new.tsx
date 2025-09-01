'use client';

import { useState, useEffect } from 'react';
import {
  FaCalculator,
  FaMapMarkerAlt,
  FaTruck,
  FaRoute,
  FaMoneyBillWave,
  FaSpinner,
  FaBuilding
} from 'react-icons/fa';
import { categoryService, companyService, rideService, Category, Company } from '@/services/backend';

interface ResultadoSimulacao {
  totalDistance: number;
  basePrice: number;
  extraKmPrice: number;
  totalPrice: number;
  route: {
    baseToOrigin: number;
    originToDestination: number;
    destinationToBase: number;
  };
}

export default function SimulationPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [empresaSelecionada, setEmpresaSelecionada] = useState<Company | null>(null);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<Category | null>(null);
  const [origemCliente, setOrigemCliente] = useState('');
  const [destinoCliente, setDestinoCliente] = useState('');
  const [distanciaManual, setDistanciaManual] = useState('');
  const [modoCalculo, setModoCalculo] = useState<'mapa' | 'manual'>('mapa');
  const [resultado, setResultado] = useState<ResultadoSimulacao | null>(null);
  const [calculando, setCalculando] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [companiesData, categoriesData] = await Promise.all([
        companyService.getAll(),
        categoryService.getAll()
      ]);
      setCompanies(companiesData.filter(c => c.status === 'active'));
      setCategories(categoriesData.filter(c => c.active));
      setError(null);
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
      setError('Erro ao carregar dados. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  const calcularPrecoMapa = async () => {
    if (!empresaSelecionada || !categoriaSelecionada || !origemCliente || !destinoCliente) {
      alert('Preencha todos os campos obrigatórios');
      return;
    }

    setCalculando(true);
    try {
      const resultado = await rideService.calculatePrice({
        categoryId: categoriaSelecionada.id,
        origin: origemCliente,
        destination: destinoCliente,
        companyBaseAddress: empresaSelecionada.address
      });
      
      setResultado(resultado);
    } catch (err) {
      console.error('Erro ao calcular preço:', err);
      alert('Erro ao calcular preço. Tente novamente.');
    } finally {
      setCalculando(false);
    }
  };

  const calcularPrecoManual = () => {
    if (!categoriaSelecionada || !distanciaManual) {
      alert('Selecione uma categoria e informe a distância');
      return;
    }

    const distancia = parseInt(distanciaManual);
    if (isNaN(distancia) || distancia <= 0) {
      alert('Informe uma distância válida');
      return;
    }

    const kmExcedente = Math.max(0, distancia - categoriaSelecionada.includedKm);
    const valorExcedente = kmExcedente * categoriaSelecionada.pricePerKm;
    const valorTotal = categoriaSelecionada.basePrice + valorExcedente;

    setResultado({
      totalDistance: distancia,
      basePrice: categoriaSelecionada.basePrice,
      extraKmPrice: valorExcedente,
      totalPrice: valorTotal,
      route: {
        baseToOrigin: Math.round(distancia * 0.3),
        originToDestination: Math.round(distancia * 0.4),
        destinationToBase: Math.round(distancia * 0.3)
      }
    });
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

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
              onClick={loadData}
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
            <FaCalculator className="text-blue-600" />
            Simulador de Preços
          </h1>
          <p className="text-gray-600 mt-1">Simule o valor de corridas com base nas regras de negócio</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulário de Simulação */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaTruck className="text-blue-600" />
            Dados da Simulação
          </h2>

          {/* Modo de Cálculo */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modo de Cálculo
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="mapa"
                  checked={modoCalculo === 'mapa'}
                  onChange={(e) => setModoCalculo(e.target.value as 'mapa' | 'manual')}
                  className="mr-2"
                />
                <FaMapMarkerAlt className="mr-1 text-green-600" />
                Baseado em Endereços
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="manual"
                  checked={modoCalculo === 'manual'}
                  onChange={(e) => setModoCalculo(e.target.value as 'mapa' | 'manual')}
                  className="mr-2"
                />
                <FaRoute className="mr-1 text-orange-600" />
                Distância Manual
              </label>
            </div>
          </div>

          {/* Seleção de Empresa */}
          {modoCalculo === 'mapa' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaBuilding className="inline mr-1" />
                Empresa *
              </label>
              <select
                value={empresaSelecionada?.id || ''}
                onChange={(e) => {
                  const empresa = companies.find(c => c.id === e.target.value);
                  setEmpresaSelecionada(empresa || null);
                }}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Selecione uma empresa</option>
                {companies.map((empresa) => (
                  <option key={empresa.id} value={empresa.id}>
                    {empresa.name} - {empresa.city}, {empresa.state}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Seleção de Categoria */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaTruck className="inline mr-1" />
              Categoria do Guincho *
            </label>
            <select
              value={categoriaSelecionada?.id || ''}
              onChange={(e) => {
                const categoria = categories.find(c => c.id === e.target.value);
                setCategoriaSelecionada(categoria || null);
              }}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Selecione uma categoria</option>
              {categories.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.name} - {formatMoney(categoria.basePrice)} + {formatMoney(categoria.pricePerKm)}/km
                </option>
              ))}
            </select>
          </div>

          {/* Campos específicos para cada modo */}
          {modoCalculo === 'mapa' ? (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="inline mr-1 text-red-500" />
                  Origem (onde está o carro) *
                </label>
                <input
                  type="text"
                  value={origemCliente}
                  onChange={(e) => setOrigemCliente(e.target.value)}
                  placeholder="Ex: Rua das Flores, 123, São Paulo, SP"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="inline mr-1 text-green-500" />
                  Destino (onde levar o carro) *
                </label>
                <input
                  type="text"
                  value={destinoCliente}
                  onChange={(e) => setDestinoCliente(e.target.value)}
                  placeholder="Ex: Oficina Central, Av. Principal, 456, São Paulo, SP"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <button
                onClick={calcularPrecoMapa}
                disabled={calculando || !empresaSelecionada || !categoriaSelecionada || !origemCliente || !destinoCliente}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
              >
                {calculando ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Calculando...
                  </>
                ) : (
                  <>
                    <FaCalculator />
                    Calcular Preço
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaRoute className="inline mr-1" />
                  Distância Total (km) *
                </label>
                <input
                  type="number"
                  value={distanciaManual}
                  onChange={(e) => setDistanciaManual(e.target.value)}
                  placeholder="Ex: 60"
                  min="1"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Distância total: Base → Origem → Destino → Base
                </p>
              </div>

              <button
                onClick={calcularPrecoManual}
                disabled={!categoriaSelecionada || !distanciaManual}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
              >
                <FaCalculator />
                Calcular Preço Manual
              </button>
            </>
          )}
        </div>

        {/* Resultado da Simulação */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaMoneyBillWave className="text-green-600" />
            Resultado da Simulação
          </h2>

          {!resultado ? (
            <div className="text-center py-12 text-gray-500">
              <FaCalculator className="mx-auto text-4xl mb-4 text-gray-300" />
              <p>Preencha os dados e clique em "Calcular Preço" para ver o resultado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Informações da Categoria */}
              {categoriaSelecionada && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">{categoriaSelecionada.name}</h3>
                  <p className="text-sm text-blue-700">{categoriaSelecionada.description}</p>
                </div>
              )}

              {/* Detalhes da Rota */}
              {modoCalculo === 'mapa' && resultado.route && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Detalhes da Rota:</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Base → Origem:</span>
                      <span>{resultado.route.baseToOrigin} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Origem → Destino:</span>
                      <span>{resultado.route.originToDestination} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Destino → Base:</span>
                      <span>{resultado.route.destinationToBase} km</span>
                    </div>
                    <div className="border-t pt-1 font-medium flex justify-between">
                      <span>Total:</span>
                      <span>{resultado.totalDistance} km</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Cálculo do Preço */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium mb-3">Cálculo do Preço:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Valor base ({categoriaSelecionada?.includedKm || 40} km inclusos):</span>
                    <span className="font-medium">{formatMoney(resultado.basePrice)}</span>
                  </div>
                  {resultado.extraKmPrice > 0 && (
                    <div className="flex justify-between">
                      <span>
                        Km excedente ({resultado.totalDistance - (categoriaSelecionada?.includedKm || 40)} × {formatMoney(categoriaSelecionada?.pricePerKm || 0)}):
                      </span>
                      <span className="font-medium">{formatMoney(resultado.extraKmPrice)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between text-lg font-bold text-green-700">
                    <span>Total:</span>
                    <span>{formatMoney(resultado.totalPrice)}</span>
                  </div>
                </div>
              </div>

              {/* Ação */}
              <div className="pt-4">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg">
                  Criar Corrida com este Valor
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Informações sobre as regras */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Importante sobre a simulação
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Modo Endereços:</strong> Calcula automaticamente as distâncias usando APIs de mapeamento</li>
                <li><strong>Modo Manual:</strong> Use quando souber a distância total exata</li>
                <li><strong>40 km inclusos:</strong> Todas as categorias incluem os primeiros 40 km no valor base</li>
                <li><strong>Distância total:</strong> Considera ida + volta + trajeto do cliente</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
