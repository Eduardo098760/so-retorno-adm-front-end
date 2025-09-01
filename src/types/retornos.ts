export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  status: 'active' | 'inactive';
}

export interface RetornoPlanejado {
  id: number;
  empresaId: number;
  categoriaId: number;
  origem: string;
  destino: string;
  origemLatLng?: string;
  destinoLatLng?: string;
  distanciaKm: number;
  dataHoraSaida: Date;
  vagasDisponiveis: number;
  valorKm: number;
  valorEstimado: number;
  status: 'ativo' | 'cancelado' | 'completo';
  publicadoWhatsApp: boolean;
  observacoes?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Relacionamentos
  empresa?: Company;
  categoria?: CategoriaGuincho;
  reservas?: ReservaRetorno[];
}

export interface ReservaRetorno {
  id: number;
  retornoId: number;
  empresaSolicitanteId: number;
  vagasSolicitadas: number;
  valorTotalReserva: number;
  status: 'pendente' | 'confirmada' | 'cancelada';
  observacoes?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Relacionamentos
  retorno?: RetornoPlanejado;
  empresaSolicitante?: Company;
}

export interface CategoriaGuincho {
  id: number;
  nome: string;
  descricao?: string;
  capacidadeMaxima?: number;
  ativa: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRetornoDto {
  categoriaId: number;
  origem: string;
  destino: string;
  dataHoraSaida: string;
  vagasDisponiveis: number;
  valorKm?: number;
  observacoes?: string;
  publicarWhatsApp?: boolean;
}

export interface RetornosStats {
  totalRetornos: number;
  retornosAtivos: number;
  totalReservas: number;
  reservasConfirmadas: number;
  taxaOcupacao: string;
  receitaTotal: number;
}
