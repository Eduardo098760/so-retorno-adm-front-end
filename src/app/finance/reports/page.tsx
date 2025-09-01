'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/auth';
import { canAccess } from '@/utils/permissions';

type RelatorioFinanceiro = {
  id: string;
  periodo: string;
  totalCorridas: number;
  valorBruto: number;
  takeRateAplicado: number;
  valorTakeRate: number;
  valorLiquido: number;
  status: 'pendente' | 'processado' | 'pago';
  dataVencimento: string;
  dataPagamento?: string;
};

type MetricaFinanceira = {
  label: string;
  valor: number;
  formato: 'moeda' | 'percentual' | 'numero';
  cor: string;
  icone: string;
};

export default function RelatoriosFinanceirosPage() {
  const { user } = useAuth();
  const isAdminEmpresa = user?.role === 'admin_empresa';
  
  const [filtroMes, setFiltroMes] = useState('2024-08');
  const [filtroStatus, setFiltroStatus] = useState<string>('todos');

  // Mock data para relatórios financeiros da empresa
  const relatoriosMock: RelatorioFinanceiro[] = [
    {
      id: '1',
      periodo: '2024-08',
      totalCorridas: 145,
      valorBruto: 18500.00,
      takeRateAplicado: 12,
      valorTakeRate: 2220.00,
      valorLiquido: 16280.00,
      status: 'pago',
      dataVencimento: '2024-09-05',
      dataPagamento: '2024-09-03'
    },
    {
      id: '2',
      periodo: '2024-07',
      totalCorridas: 138,
      valorBruto: 17200.00,
      takeRateAplicado: 12,
      valorTakeRate: 2064.00,
      valorLiquido: 15136.00,
      status: 'pago',
      dataVencimento: '2024-08-05',
      dataPagamento: '2024-08-04'
    },
    {
      id: '3',
      periodo: '2024-06',
      totalCorridas: 152,
      valorBruto: 19800.00,
      takeRateAplicado: 12,
      valorTakeRate: 2376.00,
      valorLiquido: 17424.00,
      status: 'processado',
      dataVencimento: '2024-07-05'
    },
    {
      id: '4',
      periodo: '2024-05',
      totalCorridas: 129,
      valorBruto: 16300.00,
      takeRateAplicado: 15, // Take rate diferente aplicado
      valorTakeRate: 2445.00,
      valorLiquido: 13855.00,
      status: 'pendente',
      dataVencimento: '2024-06-05'
    }
  ];

  if (!isAdminEmpresa) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Acesso Negado</h1>
        <p className="text-gray-600 mt-2">Apenas Admin da Empresa pode acessar relatórios financeiros.</p>
      </div>
    );
  }

  // Filtrar relatórios
  const relatoriosFiltrados = relatoriosMock.filter(relatorio => {
    const matchPeriodo = filtroMes === 'todos' || relatorio.periodo === filtroMes;
    const matchStatus = filtroStatus === 'todos' || relatorio.status === filtroStatus;
    return matchPeriodo && matchStatus;
  });

  // Calcular métricas
  const metricas: MetricaFinanceira[] = [
    {
      label: 'Faturamento Total',
      valor: relatoriosFiltrados.reduce((acc, r) => acc + r.valorBruto, 0),
      formato: 'moeda',
      cor: 'text-green-600',
      icone: '💰'
    },
    {
      label: 'Total de Take Rate',
      valor: relatoriosFiltrados.reduce((acc, r) => acc + r.valorTakeRate, 0),
      formato: 'moeda',
      cor: 'text-red-600',
      icone: '📊'
    },
    {
      label: 'Valor Líquido',
      valor: relatoriosFiltrados.reduce((acc, r) => acc + r.valorLiquido, 0),
      formato: 'moeda',
      cor: 'text-blue-600',
      icone: '💳'
    },
    {
      label: 'Take Rate Médio',
      valor: relatoriosFiltrados.length > 0 
        ? relatoriosFiltrados.reduce((acc, r) => acc + r.takeRateAplicado, 0) / relatoriosFiltrados.length
        : 0,
      formato: 'percentual',
      cor: 'text-purple-600',
      icone: '📈'
    }
  ];

  const formatarValor = (valor: number, formato: string) => {
    switch (formato) {
      case 'moeda':
        return `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
      case 'percentual':
        return `${valor.toFixed(1)}%`;
      case 'numero':
        return valor.toLocaleString('pt-BR');
      default:
        return valor.toString();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pago': return 'bg-green-100 text-green-800';
      case 'processado': return 'bg-yellow-100 text-yellow-800';
      case 'pendente': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pago': return 'Pago';
      case 'processado': return 'Processado';
      case 'pendente': return 'Pendente';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Relatórios Financeiros</h1>
          <p className="text-gray-600">Acompanhe repasses e take rates da sua empresa</p>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-3">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Período
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={filtroMes}
                onChange={(e) => setFiltroMes(e.target.value)}
              >
                <option value="todos">Todos os períodos</option>
                <option value="2024-08">Agosto 2024</option>
                <option value="2024-07">Julho 2024</option>
                <option value="2024-06">Junho 2024</option>
                <option value="2024-05">Maio 2024</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
              >
                <option value="todos">Todos os status</option>
                <option value="pago">Pago</option>
                <option value="processado">Processado</option>
                <option value="pendente">Pendente</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setFiltroMes('todos');
                  setFiltroStatus('todos');
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                Limpar Filtros
              </button>
            </div>
          </div>
        </div>

        {/* Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {metricas.map((metrica, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{metrica.icone}</span>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{metrica.label}</h3>
                  <p className={`text-2xl font-bold ${metrica.cor}`}>
                    {formatarValor(metrica.valor, metrica.formato)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gráfico de Evolução (Placeholder) */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Evolução Mensal</h3>
          <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">📊</div>
              <p>Gráfico de evolução dos repasses</p>
              <p className="text-sm">Integração com biblioteca de gráficos pendente</p>
            </div>
          </div>
        </div>

        {/* Tabela de Relatórios */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Histórico de Repasses</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Período
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Corridas
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor Bruto
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Take Rate
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor Líquido
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vencimento
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {relatoriosFiltrados.map((relatorio) => (
                  <tr key={relatorio.id} className="hover:bg-gray-50">
                    <td className="p-3">
                      <div className="font-medium text-gray-900">
                        {new Date(relatorio.periodo + '-01').toLocaleDateString('pt-BR', { 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="text-sm text-gray-900">{relatorio.totalCorridas}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-medium text-green-600">
                        {formatarValor(relatorio.valorBruto, 'moeda')}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="text-sm text-gray-900">
                        {relatorio.takeRateAplicado}% 
                        <div className="text-xs text-red-600">
                          -{formatarValor(relatorio.valorTakeRate, 'moeda')}
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="font-medium text-blue-600">
                        {formatarValor(relatorio.valorLiquido, 'moeda')}
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(relatorio.status)}`}>
                        {getStatusLabel(relatorio.status)}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="text-sm text-gray-900">
                        {new Date(relatorio.dataVencimento).toLocaleDateString('pt-BR')}
                      </div>
                      {relatorio.dataPagamento && (
                        <div className="text-xs text-green-600">
                          Pago em {new Date(relatorio.dataPagamento).toLocaleDateString('pt-BR')}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {relatoriosFiltrados.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              <div className="text-4xl mb-2">📄</div>
              <p>Nenhum relatório encontrado para os filtros selecionados</p>
            </div>
          )}
        </div>

        {/* Resumo de Repasses Pendentes */}
        {relatoriosFiltrados.some(r => r.status === 'pendente') && (
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-yellow-800 mb-2">⚠️ Repasses Pendentes</h3>
            <div className="space-y-2">
              {relatoriosFiltrados
                .filter(r => r.status === 'pendente')
                .map(relatorio => (
                  <div key={relatorio.id} className="flex justify-between items-center">
                    <span className="text-sm text-yellow-700">
                      {new Date(relatorio.periodo + '-01').toLocaleDateString('pt-BR', { 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </span>
                    <span className="font-medium text-yellow-800">
                      {formatarValor(relatorio.valorLiquido, 'moeda')}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
