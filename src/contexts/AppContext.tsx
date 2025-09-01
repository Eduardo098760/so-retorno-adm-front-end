import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { companyService, categoryService, dashboardService, Company, Category } from '@/services/backend';

interface AppData {
  companies: Company[];
  categories: Category[];
  stats: {
    totalCompanies: number;
    totalDrivers: number;
    totalClients: number;
    totalRides: number;
    totalRevenue: number;
  } | null;
}

interface AppContextType {
  data: AppData;
  loading: boolean;
  error: string | null;
  isOnline: boolean;
  refreshData: () => Promise<void>;
  lastUpdate: Date | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [data, setData] = useState<AppData>({
    companies: [],
    categories: [],
    stats: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Carregar todos os dados essenciais de uma vez
  const loadAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fazer todas as requisições em paralelo
      const [companiesData, categoriesData, statsData] = await Promise.all([
        companyService.getAll().catch(() => []), // Se falhar, retorna array vazio
        categoryService.getAll().catch(() => []), // Se falhar, retorna array vazio
        dashboardService.getOverview().catch(() => null) // Se falhar, retorna null
      ]);

      setData({
        companies: companiesData,
        categories: categoriesData,
        stats: statsData ? {
          totalCompanies: statsData.companies.total,
          totalDrivers: statsData.drivers.total,
          totalClients: statsData.clients.total,
          totalRides: statsData.rides.total,
          totalRevenue: statsData.rides.totalRevenue
        } : null
      });

      setIsOnline(true);
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Erro ao carregar dados da aplicação:', err);
      setError('Não foi possível conectar ao servidor. Trabalhando offline.');
      setIsOnline(false);
    } finally {
      setLoading(false);
    }
  };

  // Carregar dados ao inicializar
  useEffect(() => {
    loadAllData();
  }, []);

  // Verificar conexão periodicamente (a cada 2 minutos)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isOnline) {
        loadAllData(); // Tentar reconectar se estiver offline
      }
    }, 120000); // 2 minutos

    return () => clearInterval(interval);
  }, [isOnline]);

  const refreshData = async () => {
    await loadAllData();
  };

  const value: AppContextType = {
    data,
    loading,
    error,
    isOnline,
    refreshData,
    lastUpdate
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppData deve ser usado dentro de um AppProvider');
  }
  return context;
}

// Hook específico para empresas
export function useCompanies() {
  const { data, loading, error, isOnline } = useAppData();
  return {
    companies: data.companies,
    loading,
    error,
    isOnline
  };
}

// Hook específico para categorias
export function useCategories() {
  const { data, loading, error, isOnline } = useAppData();
  return {
    categories: data.categories,
    loading,
    error,
    isOnline
  };
}

// Hook específico para stats
export function useStats() {
  const { data, loading, error, isOnline } = useAppData();
  return {
    stats: data.stats,
    loading,
    error,
    isOnline
  };
}
