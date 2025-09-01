import { render, screen } from '../utils/test-utils'
import userEvent from '@testing-library/user-event'
import ClientsPage from '@/app/clients/page'

describe('ClientsPage', () => {
  test('renders clients page', () => {
    render(<ClientsPage />)
    expect(screen.getByText('Gerenciar Clientes')).toBeDefined()
  })

  test('displays clients table headers', () => {
    render(<ClientsPage />)
    
    // Usar seletores mais específicos para evitar duplicatas
    const table = screen.getByRole('table')
    expect(table).toBeInTheDocument()
    
    // Verificar cabeçalhos específicos da tabela
    expect(screen.getByRole('columnheader', { name: /cliente/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /empresa/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /corridas/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /total gasto/i })).toBeInTheDocument()
  })

  test('shows mock client data', () => {
    render(<ClientsPage />)
    
    expect(screen.getByText('João Silva')).toBeDefined()
    expect(screen.getByText('Maria Santos')).toBeDefined()
    expect(screen.getByText('Tech Corp')).toBeDefined()
  })

  test('search functionality exists', () => {
    render(<ClientsPage />)
    
    const searchInput = screen.getByPlaceholderText(/nome, email ou empresa/i)
    expect(searchInput).toBeDefined()
  })

  test('status filter exists', () => {
    render(<ClientsPage />)
    
    const statusFilter = screen.getByDisplayValue('Todos os Status')
    expect(statusFilter).toBeDefined()
  })

  test('add client button exists', () => {
    render(<ClientsPage />)
    
    const addButton = screen.getByText('Adicionar Cliente')
    expect(addButton).toBeDefined()
  })

  test('displays statistics cards', () => {
    render(<ClientsPage />)
    
    expect(screen.getByText('Total de Clientes')).toBeDefined()
    expect(screen.getByText('Clientes Ativos')).toBeDefined()
    expect(screen.getByText('Total de Corridas')).toBeDefined()
    expect(screen.getByText('Receita Total')).toBeDefined()
  })

  test('search input works', async () => {
    const user = userEvent.setup()
    render(<ClientsPage />)
    
    const searchInput = screen.getByPlaceholderText(/nome, email ou empresa/i)
    await user.type(searchInput, 'João')
    
    expect(searchInput).toHaveValue('João')
  })

  test('client actions are present', () => {
    render(<ClientsPage />)
    
    const detailsButtons = screen.getAllByText('Ver Detalhes')
    const editButtons = screen.getAllByText('Editar')
    
    expect(detailsButtons.length).toBeGreaterThan(0)
    expect(editButtons.length).toBeGreaterThan(0)
  })
})
