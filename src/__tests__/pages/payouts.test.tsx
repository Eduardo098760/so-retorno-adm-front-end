import { render, screen } from '../utils/test-utils'
import PayoutsPage from '@/app/payouts/page'

describe('PayoutsPage', () => {
  test('renders payouts page', () => {
    render(<PayoutsPage />)
    expect(screen.getByText('Pagamentos para Motoristas')).toBeDefined()
  })

  test('displays payouts table headers', () => {
    render(<PayoutsPage />)
    
    // Usar seletores mais específicos
    const table = screen.getByRole('table')
    expect(table).toBeInTheDocument()
    
    expect(screen.getByRole('columnheader', { name: /motorista/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /período/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /corridas/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /valor bruto/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /comissão/i })).toBeInTheDocument()
  })

  test('shows mock payouts data', () => {
    render(<PayoutsPage />)
    
    expect(screen.getByText('Carlos Santos')).toBeDefined()
    expect(screen.getByText('João Silva')).toBeDefined()
    expect(screen.getByText('Maria Oliveira')).toBeDefined()
  })

  test('displays statistics cards', () => {
    render(<PayoutsPage />)
    
    // Verificar se as estatísticas estão presentes
    expect(screen.getByText(/pendentes/i)).toBeInTheDocument()
    expect(screen.getByText(/concluídos/i)).toBeInTheDocument()
    expect(screen.getByText(/total geral/i)).toBeInTheDocument()
  })

  test('search functionality exists', () => {
    render(<PayoutsPage />)
    
    const searchInput = screen.getByPlaceholderText(/motorista ou período/i)
    expect(searchInput).toBeDefined()
  })

  test('process pending button exists', () => {
    render(<PayoutsPage />)
    
    const processButton = screen.getByText('Processar Pendentes')
    expect(processButton).toBeDefined()
  })

  test('export report button exists', () => {
    render(<PayoutsPage />)
    
    const exportButton = screen.getByText('Exportar Relatório')
    expect(exportButton).toBeDefined()
  })
})
