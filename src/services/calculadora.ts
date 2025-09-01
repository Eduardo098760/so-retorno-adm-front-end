import { CalculoCorrida, ResultadoCalculo, EmpresaBase } from '@/types/guincho';

// Mock para simular API de mapas (Google Maps, Mapbox, etc.)
// Em produção, substitua por chamadas reais para APIs de mapas
export class MapaService {
  
  // Simula cálculo de distância entre dois pontos
  private static async calcularDistancia(origem: string, destino: string): Promise<number> {
    // Simula delay de API
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Mock: gera distância baseada no comprimento dos endereços (simulação)
    const fator = (origem.length + destino.length) / 10;
    const distanciaBase = Math.random() * 50 + 10; // Entre 10-60km
    return Math.round(distanciaBase * fator * 0.1);
  }

  // Calcula a rota completa: Base → Origem → Destino → Base
  static async calcularRotaCompleta(
    empresaBase: EmpresaBase,
    origemCliente: string,
    destinoCliente: string
  ): Promise<{ distanciaTotal: number; rotaDetalhada: any }> {
    
    const [baseParaOrigem, origemParaDestino, destinoParaBase] = await Promise.all([
      this.calcularDistancia(empresaBase.endereco, origemCliente),
      this.calcularDistancia(origemCliente, destinoCliente),
      this.calcularDistancia(destinoCliente, empresaBase.endereco)
    ]);

    const distanciaTotal = baseParaOrigem + origemParaDestino + destinoParaBase;

    return {
      distanciaTotal,
      rotaDetalhada: {
        baseParaOrigem,
        origemParaDestino,
        destinoParaBase
      }
    };
  }
}

// Serviço principal para cálculo de corridas
export class CalculadoraCorridaService {
  
  static async calcularCorrida(calculo: CalculoCorrida): Promise<ResultadoCalculo> {
    // 1. Calcular distância total via mapas
    const { distanciaTotal, rotaDetalhada } = await MapaService.calcularRotaCompleta(
      calculo.empresaBase,
      calculo.origemCliente,
      calculo.destinoCliente
    );

    // 2. Aplicar regra de negócio
    const { categoria } = calculo;
    const kmIncluso = categoria.kmIncluso;
    
    let valorBase = categoria.valorSaida;
    let kmExcedente = 0;
    let valorExcedente = 0;
    let valorTotal = valorBase;

    // Se passou do km incluso, calcular excedente
    if (distanciaTotal > kmIncluso) {
      kmExcedente = distanciaTotal - kmIncluso;
      valorExcedente = kmExcedente * categoria.valorPorKm;
      valorTotal = valorBase + valorExcedente;
    }

    return {
      distanciaTotal,
      valorBase,
      kmExcedente,
      valorExcedente,
      valorTotal,
      rotaDetalhada
    };
  }

  // Método para calcular apenas baseado em distância (sem mapas)
  static calcularPorDistancia(
    distanciaTotal: number,
    categoria: any
  ): Omit<ResultadoCalculo, 'rotaDetalhada'> {
    const kmIncluso = categoria.kmIncluso || 40;
    
    let valorBase = categoria.valorSaida;
    let kmExcedente = 0;
    let valorExcedente = 0;
    let valorTotal = valorBase;

    if (distanciaTotal > kmIncluso) {
      kmExcedente = distanciaTotal - kmIncluso;
      valorExcedente = kmExcedente * categoria.valorPorKm;
      valorTotal = valorBase + valorExcedente;
    }

    return {
      distanciaTotal,
      valorBase,
      kmExcedente,
      valorExcedente,
      valorTotal
    };
  }
}

// Utilidades para formatação
export class FormatadorUtils {
  static formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  static formatarDistancia(km: number): string {
    return `${km.toFixed(1)} km`;
  }
}

// Empresas mock com endereços base
export const empresasMock: EmpresaBase[] = [
  {
    id: '1',
    nome: 'Guincho São Paulo',
    endereco: 'Rua das Flores, 123 - Vila Madalena, São Paulo - SP',
    latitude: -23.5505,
    longitude: -46.6333
  },
  {
    id: '2',
    nome: 'Reboque Express',
    endereco: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
    latitude: -23.5629,
    longitude: -46.6544
  },
  {
    id: '3',
    nome: 'Guincho 24h Rio',
    endereco: 'Rua das Laranjeiras, 456 - Laranjeiras, Rio de Janeiro - RJ',
    latitude: -22.9068,
    longitude: -43.1729
  }
];
