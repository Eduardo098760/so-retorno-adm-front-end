// Tipos para categorias de guincho
export interface CategoriaGuincho {
  id: string;
  nome: string;
  descricao: string;
  valorSaida: number; // Valor fixo até 40km
  valorPorKm: number; // Valor por km excedente
  kmIncluso: number; // Km inclusos (padrão 40)
  ativo: boolean;
}

// Tipos para empresa
export interface EmpresaBase {
  id: string;
  nome: string;
  endereco: string;
  latitude?: number;
  longitude?: number;
}

// Tipos para corrida
export interface CalculoCorrida {
  origemCliente: string;
  destinoCliente: string;
  categoria: CategoriaGuincho;
  empresaBase: EmpresaBase;
}

export interface ResultadoCalculo {
  distanciaTotal: number; // em km
  valorBase: number; // valor até 40km
  kmExcedente: number; // km que passaram de 40
  valorExcedente: number; // valor dos km excedentes
  valorTotal: number; // valor final
  rotaDetalhada: {
    baseParaOrigem: number;
    origemParaDestino: number;
    destinoParaBase: number;
  };
}

// Dados mock das categorias
export const categorias: CategoriaGuincho[] = [
  {
    id: '1',
    nome: 'Guincho Leve',
    descricao: 'Para carros de passeio, motos e veículos leves',
    valorSaida: 250,
    valorPorKm: 3,
    kmIncluso: 40,
    ativo: true
  },
  {
    id: '2',
    nome: 'Guincho Pesado',
    descricao: 'Para caminhões, ônibus e veículos pesados',
    valorSaida: 400,
    valorPorKm: 5,
    kmIncluso: 40,
    ativo: true
  },
  {
    id: '3',
    nome: 'Guincho Especializado',
    descricao: 'Para veículos especiais e cargas perigosas',
    valorSaida: 600,
    valorPorKm: 8,
    kmIncluso: 40,
    ativo: true
  },
  {
    id: '4',
    nome: 'Moto Guincho',
    descricao: 'Exclusivo para motocicletas',
    valorSaida: 150,
    valorPorKm: 2,
    kmIncluso: 40,
    ativo: true
  }
];
