import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { AppProvider, useAppData, useCompanies, useCategories } from '@/contexts/AppContext'

// Mock dos serviços
jest.mock('@/services/company.service', () => ({
  getAll: jest.fn(),
  getStats: jest.fn()
}))

jest.mock('@/services/category.service', () => ({
  getAll: jest.fn(),
  getStats: jest.fn()
}))

jest.mock('@/services/driver.service', () => ({
  getAll: jest.fn(),
  getStats: jest.fn()
}))

jest.mock('@/services/client.service', () => ({
  getAll: jest.fn(),
  getStats: jest.fn()
}))

// Componentes de teste
const TestComponent = () => {
  const { stats, isOnline } = useAppData()
  
  if (!isOnline) {
    return <div>Offline mode</div>
  }
  
  return (
    <div>
      <div data-testid="companies-count">{stats.companies.total}</div>
      <div data-testid="categories-count">{stats.categories.total}</div>
      <div data-testid="stats-companies">{stats.companies.total}</div>
    </div>
  )
}

const CompaniesTestComponent = () => {
  const { companies, loading } = useCompanies()
  
  if (loading) return <div>Loading companies...</div>
  
  return (
    <div>
      {companies.map(company => (
        <div key={company.id}>{company.name}</div>
      ))}
    </div>
  )
}

describe('AppContext', () => {
  const mockCompanyService = require('@/services/company.service')
  const mockCategoryService = require('@/services/category.service')
  const mockDriverService = require('@/services/driver.service')
  const mockClientService = require('@/services/client.service')

  beforeEach(() => {
    // Reset todos os mocks
    jest.clearAllMocks()
    
    // Setup mocks padrão que funcionam
    mockCompanyService.getAll.mockResolvedValue([
      { id: 1, name: 'Empresa Teste', email: 'test@company.com', active: true }
    ])
    mockCompanyService.getStats.mockResolvedValue({ 
      total: 1, 
      active: 1, 
      revenue: 1000 
    })
    
    mockCategoryService.getAll.mockResolvedValue([
      { id: 1, name: 'Guincho Leve', description: 'Categoria teste', active: true, basePrice: 50 }
    ])
    mockCategoryService.getStats.mockResolvedValue({ 
      total: 1, 
      active: 1 
    })
    
    mockDriverService.getAll.mockResolvedValue([])
    mockDriverService.getStats.mockResolvedValue({ 
      total: 0, 
      active: 0, 
      onDuty: 0 
    })
    
    mockClientService.getAll.mockResolvedValue([])
    mockClientService.getStats.mockResolvedValue({ 
      total: 0, 
      active: 0, 
      revenue: 0 
    })
  })

  describe('AppProvider', () => {
    test('deve carregar dados iniciais', async () => {
      render(
        <AppProvider>
          <TestComponent />
        </AppProvider>
      )

      // Esperar os dados carregarem
      await waitFor(() => {
        expect(screen.getByTestId('companies-count')).toHaveTextContent('1')
        expect(screen.getByTestId('categories-count')).toHaveTextContent('1')
        expect(screen.getByTestId('stats-companies')).toHaveTextContent('1')
      }, { timeout: 3000 })
    })

    test('deve tratar erro de conexão e entrar em modo offline', async () => {
      // Simular falha na API
      mockCompanyService.getStats.mockRejectedValue(new Error('Network error'))
      
      render(
        <AppProvider>
          <TestComponent />
        </AppProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Offline mode')).toBeInTheDocument()
      })
    })
  })

  describe('useCompanies hook', () => {
    test('deve retornar lista de empresas', async () => {
      render(
        <AppProvider>
          <CompaniesTestComponent />
        </AppProvider>
      )

      expect(screen.getByText('Loading companies...')).toBeInTheDocument()

      await waitFor(() => {
        expect(screen.getByText('Empresa Teste')).toBeInTheDocument()
      })
    })
  })
})
