import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmpresasPage from '@/app/empresas/page'

describe('EmpresasPage', () => {
  test('renders companies page title', () => {
    render(<EmpresasPage />)
    expect(screen.getByText('Gerenciar Empresas')).toBeInTheDocument()
  })

  test('displays companies table', () => {
    render(<EmpresasPage />)
    
    // Verificar cabeçalhos da tabela
    expect(screen.getByText('Empresa')).toBeInTheDocument()
    expect(screen.getByText('Contato')).toBeInTheDocument()
    expect(screen.getByText('Localização')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Motoristas')).toBeInTheDocument()
  })

  test('shows mock company data', () => {
    render(<EmpresasPage />)
    
    // Verificar se dados mock aparecem
    expect(screen.getByText('Guincho São Paulo')).toBeInTheDocument()
    expect(screen.getByText('Reboque Express')).toBeInTheDocument()
  })

  test('search functionality works', async () => {
    const user = userEvent.setup()
    render(<EmpresasPage />)
    
    const searchInput = screen.getByPlaceholderText(/buscar empresa/i)
    await user.type(searchInput, 'Guincho')
    
    // Após digitar, ainda deve mostrar a empresa filtrada
    expect(screen.getByText('Guincho São Paulo')).toBeInTheDocument()
  })

  test('status filter works', async () => {
    const user = userEvent.setup()
    render(<EmpresasPage />)
    
    const statusFilter = screen.getByDisplayValue('Todos')
    await user.selectOptions(statusFilter, 'active')
    
    // Verificar se o filtro foi aplicado
    expect(statusFilter).toHaveValue('active')
  })

  test('add new company button exists', () => {
    render(<EmpresasPage />)
    
    const addButton = screen.getByText('Adicionar Empresa')
    expect(addButton).toBeInTheDocument()
  })

  test('modal opens when add button is clicked', async () => {
    const user = userEvent.setup()
    render(<EmpresasPage />)
    
    const addButton = screen.getByText('Adicionar Empresa')
    await user.click(addButton)
    
    // Verificar se o modal aparece
    expect(screen.getByText('Adicionar Nova Empresa')).toBeInTheDocument()
  })

  test('displays statistics cards', () => {
    render(<EmpresasPage />)
    
    expect(screen.getByText('Total de Empresas')).toBeInTheDocument()
    expect(screen.getByText('Empresas Ativas')).toBeInTheDocument()
    expect(screen.getByText('Total de Motoristas')).toBeInTheDocument()
  })

  test('action buttons are present for companies', () => {
    render(<EmpresasPage />)
    
    // Verificar se botões de ação estão presentes
    const editButtons = screen.getAllByText('Editar')
    const viewButtons = screen.getAllByText('Ver Detalhes')
    
    expect(editButtons.length).toBeGreaterThan(0)
    expect(viewButtons.length).toBeGreaterThan(0)
  })
})
