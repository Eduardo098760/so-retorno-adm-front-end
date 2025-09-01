import { useState, useEffect, useCallback } from 'react';

interface UseApiOptions<T> {
  initialData?: T;
  autoLoad?: boolean;
  deps?: React.DependencyList;
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  setData: (data: T) => void;
}

// Hook genérico para gerenciar chamadas da API
export function useApi<T>(
  apiCall: () => Promise<T>,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  const { initialData = null, autoLoad = true, deps = [] } = options;
  
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      console.error('API Error:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  }, [apiCall]);

  useEffect(() => {
    if (autoLoad) {
      reload();
    }
  }, [reload, autoLoad, ...deps]);

  return {
    data,
    loading,
    error,
    reload,
    setData
  };
}

// Hook específico para dados com paginação
interface UsePaginatedApiOptions<T> extends UseApiOptions<T[]> {
  pageSize?: number;
  initialPage?: number;
}

interface UsePaginatedApiReturn<T> extends UseApiReturn<T[]> {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  nextPage: () => void;
  previousPage: () => void;
  goToPage: (page: number) => void;
}

export function usePaginatedApi<T>(
  apiCall: (page: number, pageSize: number) => Promise<{ data: T[]; total: number }>,
  options: UsePaginatedApiOptions<T> = {}
): UsePaginatedApiReturn<T> {
  const { pageSize = 20, initialPage = 1, ...apiOptions } = options;
  
  const [page, setPage] = useState(initialPage);
  const [totalItems, setTotalItems] = useState(0);
  
  const paginatedApiCall = useCallback(async () => {
    const result = await apiCall(page, pageSize);
    setTotalItems(result.total);
    return result.data;
  }, [apiCall, page, pageSize]);

  const api = useApi(paginatedApiCall, apiOptions);
  
  const totalPages = Math.ceil(totalItems / pageSize);
  const hasNextPage = page < totalPages;
  const hasPreviousPage = page > 1;

  const nextPage = () => {
    if (hasNextPage) {
      setPage(p => p + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage) {
      setPage(p => p - 1);
    }
  };

  const goToPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  return {
    ...api,
    page,
    pageSize,
    totalItems,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    nextPage,
    previousPage,
    goToPage
  };
}

// Hook para cache simples de dados
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class SimpleCache {
  private cache = new Map<string, CacheEntry<any>>();

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  invalidate(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }
}

const cache = new SimpleCache();

// Hook para dados com cache
export function useCachedApi<T>(
  apiCall: () => Promise<T>,
  cacheKey: string,
  ttl: number = 5 * 60 * 1000,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> & { invalidateCache: () => void } {
  const cachedApiCall = useCallback(async () => {
    // Tentar pegar do cache primeiro
    const cached = cache.get<T>(cacheKey);
    if (cached) {
      return cached;
    }

    // Se não estiver no cache, buscar da API
    const result = await apiCall();
    cache.set(cacheKey, result, ttl);
    return result;
  }, [apiCall, cacheKey, ttl]);

  const api = useApi(cachedApiCall, options);

  const invalidateCache = useCallback(() => {
    cache.invalidate(cacheKey);
  }, [cacheKey]);

  return {
    ...api,
    invalidateCache
  };
}

export default useApi;
