import { render, screen } from '@testing-library/react'
import PricingPage from '@/app/pricing/page'

describe('PricingPage', () => {
  test('renders pricing page', () => {
    render(<PricingPage />)
    expect(screen.getByText('Configuração de Preços')).toBeDefined()
  })

  test('displays pricing table headers', () => {
    render(<PricingPage />)
    
    expect(screen.getByText('Regra de Preço')).toBeDefined()
    expect(screen.getByText('Tarifa Base')).toBeDefined()
    expect(screen.getByText('Por Km / Por Min')).toBeDefined()
    expect(screen.getByText('Mínimo / Máximo')).toBeDefined()
    expect(screen.getByText('Multiplicador')).toBeDefined()
  })

  test('shows mock pricing rules', () => {
    render(<PricingPage />)
    
    expect(screen.getByText('Tarifa Padrão')).toBeDefined()
    expect(screen.getByText('Tarifa Noturna')).toBeDefined()
    expect(screen.getByText('Tarifa Premium')).toBeDefined()
  })

  test('displays statistics cards', () => {
    render(<PricingPage />)
    
    expect(screen.getByText('Total de Regras')).toBeDefined()
    expect(screen.getByText('Regras Ativas')).toBeDefined()
    expect(screen.getByText('Tarifa Mínima Média')).toBeDefined()
  })

  test('search functionality exists', () => {
    render(<PricingPage />)
    
    const searchInput = screen.getByPlaceholderText(/nome ou descrição/i)
    expect(searchInput).toBeDefined()
  })

  test('new pricing rule button exists', () => {
    render(<PricingPage />)
    
    const newRuleButton = screen.getByText('Nova Regra de Preço')
    expect(newRuleButton).toBeDefined()
  })

  test('price simulator section exists', () => {
    render(<PricingPage />)
    
    expect(screen.getByText('Simulador de Preço')).toBeDefined()
    expect(screen.getByText('Calcular Preço')).toBeDefined()
  })
})
