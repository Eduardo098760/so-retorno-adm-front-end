import api from './api';
import { RetornoPlanejado, CreateRetornoDto, ReservaRetorno, RetornosStats, CategoriaGuincho } from '@/types/retornos';

export const retornosService = {
  // CRUD Básico de Retornos
  async getAll(filters?: Record<string, any>): Promise<RetornoPlanejado[]> {
    const params = new URLSearchParams(filters);
    const response = await api.get(`/retornos?${params}`);
    return response.data;
  },

  async getById(id: number): Promise<RetornoPlanejado> {
    const response = await api.get(`/retornos/${id}`);
    return response.data;
  },

  async create(data: CreateRetornoDto): Promise<RetornoPlanejado> {
    const response = await api.post('/retornos', data);
    return response.data;
  },

  async update(id: number, data: Partial<CreateRetornoDto>): Promise<RetornoPlanejado> {
    const response = await api.patch(`/retornos/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/retornos/${id}`);
  },

  // Funcionalidades Específicas
  async calcularPreco(categoriaId: number, distanciaKm: number): Promise<{ valorEstimado: number }> {
    const response = await api.post('/retornos/calcular-preco', {
      categoriaId,
      distanciaKm
    });
    return response.data;
  },

  async publicarWhatsApp(id: number): Promise<{ success: boolean; message: string }> {
    const response = await api.post(`/retornos/${id}/publicar-whatsapp`);
    return response.data;
  },

  async getStats(): Promise<RetornosStats> {
    const response = await api.get('/retornos/estatisticas');
    return response.data;
  }
};

export const reservasService = {
  // CRUD de Reservas
  async getAll(filters?: Record<string, any>): Promise<ReservaRetorno[]> {
    const params = new URLSearchParams(filters);
    const response = await api.get(`/retornos/reservas?${params}`);
    return response.data;
  },

  async create(data: {
    retornoId: number;
    vagasSolicitadas: number;
    observacoes?: string;
  }): Promise<ReservaRetorno> {
    const response = await api.post('/retornos/reservas', data);
    return response.data;
  },

  async updateStatus(id: number, status: 'confirmada' | 'cancelada'): Promise<ReservaRetorno> {
    const response = await api.patch(`/retornos/reservas/${id}/status`, { status });
    return response.data;
  }
};

export const categoriasService = {
  // CRUD de Categorias
  async getAll(): Promise<CategoriaGuincho[]> {
    const response = await api.get('/categorias-guincho');
    return response.data;
  },

  async create(data: {
    nome: string;
    descricao?: string;
    capacidadeMaxima?: number;
  }): Promise<CategoriaGuincho> {
    const response = await api.post('/categorias-guincho', data);
    return response.data;
  },

  async update(id: number, data: Partial<CategoriaGuincho>): Promise<CategoriaGuincho> {
    const response = await api.patch(`/categorias-guincho/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/categorias-guincho/${id}`);
  }
};
