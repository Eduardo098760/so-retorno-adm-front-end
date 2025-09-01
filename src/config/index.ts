// Configurações do ambiente e backend
export const config = {
  // URL base do backend
  backend: {
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000',
    timeout: 10000, // 10 segundos
  },
  
  // URLs de endpoints específicos
  endpoints: {
    // Autenticação
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      me: '/auth/me',
      refresh: '/auth/refresh'
    },
    
    // Empresas
    companies: {
      base: '/companies',
      stats: '/companies/stats'
    },
    
    // Motoristas
    drivers: {
      base: '/drivers',
      stats: '/drivers/stats'
    },
    
    // Clientes
    clients: {
      base: '/clients',
      stats: '/clients/stats'
    },
    
    // Categorias
    categories: {
      base: '/categories'
    },
    
    // Corridas
    rides: {
      base: '/rides',
      stats: '/rides/stats',
      calculatePrice: '/rides/calculate-price'
    },
    
    // Pagamentos
    payouts: {
      base: '/payouts',
      stats: '/payouts/stats',
      approve: (id: string) => `/payouts/${id}/approve`,
      reject: (id: string) => `/payouts/${id}/reject`,
      paid: (id: string) => `/payouts/${id}/paid`
    },
    
    // Dashboard
    dashboard: {
      overview: '/dashboard/overview',
      revenueChart: '/dashboard/revenue-chart',
      ridesChart: '/dashboard/rides-chart',
      topPerformers: '/dashboard/top-performers'
    },
    
    // Relatórios
    reports: {
      financial: '/reports/financial',
      driverPerformance: '/reports/driver-performance',
      export: (reportType: string) => `/reports/export/${reportType}`
    }
  },
  
  // Configurações de paginação
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100
  },
  
  // Configurações de cache
  cache: {
    defaultTTL: 5 * 60 * 1000, // 5 minutos
    statsTTL: 2 * 60 * 1000,   // 2 minutos para stats
  },
  
  // Configurações de mapa
  maps: {
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    defaultCenter: { lat: -23.5505, lng: -46.6333 }, // São Paulo
    defaultZoom: 10
  },
  
  // Configurações de formato
  formats: {
    currency: 'pt-BR',
    locale: 'pt-BR',
    timezone: 'America/Sao_Paulo'
  },
  
  // Regras de negócio
  business: {
    guincho: {
      kmInclusosPadrao: 40,
      valorMinimoSaida: 100,
      distanciaMaximaAtendimento: 200
    }
  },
  
  // Configurações de validação
  validation: {
    phone: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    cep: /^\d{5}-?\d{3}$/,
    cpf: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
    cnpj: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/
  }
};

// Função para construir URLs
export const buildUrl = (endpoint: string, params?: Record<string, string | number>) => {
  let url = `${config.backend.baseURL}${endpoint}`;
  
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, value.toString());
    });
    url += `?${searchParams.toString()}`;
  }
  
  return url;
};

// Função para formatar moeda
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat(config.formats.locale, {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

// Função para formatar data
export const formatDate = (date: string | Date) => {
  return new Intl.DateTimeFormat(config.formats.locale).format(new Date(date));
};

// Função para formatar data e hora
export const formatDateTime = (date: string | Date) => {
  return new Intl.DateTimeFormat(config.formats.locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
};

export default config;
