import React from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { AppProvider } from '@/contexts/AppContext'

// Mock das funções de API para evitar chamadas reais
jest.mock('@/services/company.service', () => ({
  getAll: jest.fn().mockResolvedValue([]),
  getStats: jest.fn().mockResolvedValue({ total: 0, active: 0, revenue: 0 })
}))

jest.mock('@/services/category.service', () => ({
  getAll: jest.fn().mockResolvedValue([]),
  getStats: jest.fn().mockResolvedValue({ total: 0, active: 0 })
}))

jest.mock('@/services/driver.service', () => ({
  getAll: jest.fn().mockResolvedValue([]),
  getStats: jest.fn().mockResolvedValue({ total: 0, active: 0, onDuty: 0 })
}))

jest.mock('@/services/client.service', () => ({
  getAll: jest.fn().mockResolvedValue([]),
  getStats: jest.fn().mockResolvedValue({ total: 0, active: 0, revenue: 0 })
}))

// Provider wrapper para testes que precisam de contexto
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <AppProvider>
      {children}
    </AppProvider>
  )
}

// Função customizada de render que inclui o provider
const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

// Re-export everything
export * from '@testing-library/react'

// Override render method
export { customRender as render }
