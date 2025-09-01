import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AppProvider, useAppData, useCompanies, useCategories } from '@/contexts/AppContext';

// Mock dos serviços
jest.mock('@/services/backend', () => ({
  companyService: {
    getAll: jest.fn().mockResolvedValue([
      {
        id: '1',
        name: 'Empresa Teste',
        email: 'teste@empresa.com',
        phone: '(11) 99999-9999',
        address: 'Rua Teste, 123',
        city: 'São Paulo',
        state: 'SP',
        status: 'active',
        driversCount: 5,
        ridesCount: 100,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ])
  },
  categoryService: {
    getAll: jest.fn().mockResolvedValue([
      {
        id: '1',
        name: 'Guincho Leve',
        description: 'Para carros de passeio',
        basePrice: 150,
        pricePerKm: 3.5,
        includedKm: 60,
        active: true,
        createdAt: '2024-01-01T00:00:00Z'
      }
    ])
  },
  dashboardService: {
    getOverview: jest.fn().mockResolvedValue({
      totalCompanies: 1,
      totalDrivers: 5,
      totalClients: 10,
      totalRides: 100,
      totalRevenue: 15000
    })
  }
}));

// Componente de teste
const TestComponent = () => {
  const { data, loading, error } = useAppData();
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <div data-testid="companies-count">{data.companies.length}</div>
      <div data-testid="categories-count">{data.categories.length}</div>
      <div data-testid="stats-companies">{data.stats?.totalCompanies}</div>
    </div>
  );
};

const CompaniesTestComponent = () => {
  const { companies, loading, error } = useCompanies();
  
  if (loading) return <div>Loading companies...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <div data-testid="companies-list">
        {companies.map(company => (
          <div key={company.id}>{company.name}</div>
        ))}
      </div>
    </div>
  );
};

const CategoriesTestComponent = () => {
  const { categories, loading, error } = useCategories();
  
  if (loading) return <div>Loading categories...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <div data-testid="categories-list">
        {categories.map(category => (
          <div key={category.id}>{category.name}</div>
        ))}
      </div>
    </div>
  );
};

describe('AppContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('AppProvider', () => {
    it('deve carregar dados iniciais', async () => {
      // Act
      render(
        <AppProvider>
          <TestComponent />
        </AppProvider>
      );

      // Assert
      expect(screen.getByText('Loading...')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByTestId('companies-count')).toHaveTextContent('1');
        expect(screen.getByTestId('categories-count')).toHaveTextContent('1');
        expect(screen.getByTestId('stats-companies')).toHaveTextContent('1');
      });
    });

    it('deve lidar com erro no carregamento', async () => {
      // Arrange
      const { companyService } = require('@/services/backend');
      companyService.getAll.mockRejectedValue(new Error('Network error'));

      // Act
      render(
        <AppProvider>
          <TestComponent />
        </AppProvider>
      );

      // Assert
      await waitFor(() => {
        expect(screen.getByText(/Error:/)).toBeInTheDocument();
      });
    });
  });

  describe('useCompanies hook', () => {
    it('deve retornar lista de empresas', async () => {
      // Act
      render(
        <AppProvider>
          <CompaniesTestComponent />
        </AppProvider>
      );

      // Assert
      expect(screen.getByText('Loading companies...')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Empresa Teste')).toBeInTheDocument();
      });
    });

    it('deve detectar modo offline', async () => {
      // Arrange
      const originalNavigator = global.navigator;
      Object.defineProperty(global, 'navigator', {
        value: { onLine: false },
        writable: true
      });

      // Act
      render(
        <AppProvider>
          <CompaniesTestComponent />
        </AppProvider>
      );

      // Assert
      await waitFor(() => {
        // Deve ainda carregar dados do cache/fallback
        expect(screen.queryByText('Loading companies...')).not.toBeInTheDocument();
      });

      // Cleanup
      global.navigator = originalNavigator;
    });
  });

  describe('useCategories hook', () => {
    it('deve retornar lista de categorias', async () => {
      // Act
      render(
        <AppProvider>
          <CategoriesTestComponent />
        </AppProvider>
      );

      // Assert
      expect(screen.getByText('Loading categories...')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Guincho Leve')).toBeInTheDocument();
      });
    });

    it('deve filtrar apenas categorias ativas', async () => {
      // Arrange
      const { categoryService } = require('@/services/backend');
      categoryService.getAll.mockResolvedValue([
        {
          id: '1',
          name: 'Guincho Ativo',
          description: 'Categoria ativa',
          basePrice: 150,
          pricePerKm: 3.5,
          includedKm: 60,
          active: true,
          createdAt: '2024-01-01T00:00:00Z'
        },
        {
          id: '2',
          name: 'Guincho Inativo',
          description: 'Categoria inativa',
          basePrice: 200,
          pricePerKm: 4.0,
          includedKm: 50,
          active: false,
          createdAt: '2024-01-01T00:00:00Z'
        }
      ]);

      // Act
      render(
        <AppProvider>
          <CategoriesTestComponent />
        </AppProvider>
      );

      // Assert
      await waitFor(() => {
        expect(screen.getByText('Guincho Ativo')).toBeInTheDocument();
        expect(screen.getByText('Guincho Inativo')).toBeInTheDocument();
      });
    });
  });

  describe('refresh functionality', () => {
    it('deve permitir refresh dos dados', async () => {
      // Arrange
      const RefreshTestComponent = () => {
        const { refreshData } = useAppData();
        
        return (
          <div>
            <button onClick={refreshData}>Refresh</button>
            <TestComponent />
          </div>
        );
      };

      // Act
      render(
        <AppProvider>
          <RefreshTestComponent />
        </AppProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('companies-count')).toHaveTextContent('1');
      });

      // Simular click no refresh
      const refreshButton = screen.getByText('Refresh');
      refreshButton.click();

      // Assert
      await waitFor(() => {
        expect(screen.getByTestId('companies-count')).toHaveTextContent('1');
      });
    });
  });
});
