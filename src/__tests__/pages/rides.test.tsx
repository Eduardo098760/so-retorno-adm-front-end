import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RidesPage from '@/app/rides/page'

describe('RidesPage', () => {
  test('renders rides page', () => {
    render(<RidesPage />)
    expect(screen.getByText('Gerenciar Corridas')).toBeDefined()
  })

  test('displays rides table headers', () => {
    render(<RidesPage />)
    
    expect(screen.getByText('Cliente')).toBeDefined()
    expect(screen.getByText('Motorista')).toBeDefined()
    expect(screen.getByText('Rota')).toBeDefined()
    expect(screen.getByText('Status')).toBeDefined()
    expect(screen.getByText('Valor')).toBeDefined()
  })

  test('shows mock rides data', () => {
    render(<RidesPage />)
    
    expect(screen.getByText('João Silva')).toBeDefined()
    expect(screen.getByText('Carlos Santos')).toBeDefined()
  })

  test('search functionality exists', () => {
    render(<RidesPage />)
    
    const searchInput = screen.getByPlaceholderText(/cliente, motorista ou rota/i)
    expect(searchInput).toBeDefined()
  })

  test('status filter exists', () => {
    render(<RidesPage />)
    
    const statusFilter = screen.getByDisplayValue('Todos os Status')
    expect(statusFilter).toBeDefined()
  })

  test('displays statistics cards', () => {
    render(<RidesPage />)
    
    expect(screen.getByText('Total de Corridas')).toBeDefined()
    expect(screen.getByText('Corridas Concluídas')).toBeDefined()
    expect(screen.getByText('Em Andamento')).toBeDefined()
    expect(screen.getByText('Receita Total')).toBeDefined()
  })

  test('ride actions are present', () => {
    render(<RidesPage />)
    
    const detailsButtons = screen.getAllByText('Ver Detalhes')
    expect(detailsButtons.length).toBeGreaterThan(0)
  })
})
