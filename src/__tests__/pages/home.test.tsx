import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useAuth } from '@/hooks/auth'
import HomePage from '@/app/page'

// Mock do hook useAuth
jest.mock('@/hooks/auth')
const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>

describe('HomePage', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      user: {
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        role: 'SUPER_ADMIN',
        companyId: '1'
      },
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('renders dashboard title', () => {
    render(<HomePage />)
    expect(screen.getByText('Dashboard Principal')).toBeInTheDocument()
  })

  test('displays stats cards', () => {
    render(<HomePage />)
    
    // Verificar se os cards de estatísticas estão presentes
    expect(screen.getByText('Empresas Ativas')).toBeInTheDocument()
    expect(screen.getByText('Usuários Totais')).toBeInTheDocument()
    expect(screen.getByText('Corridas Hoje')).toBeInTheDocument()
    expect(screen.getByText('Receita Mensal')).toBeInTheDocument()
  })

  test('shows quick actions for super admin', () => {
    render(<HomePage />)
    
    // Verificar ações rápidas para Super Admin
    expect(screen.getByText('Gerenciar Empresas')).toBeInTheDocument()
    expect(screen.getByText('Configurações do Sistema')).toBeInTheDocument()
  })

  test('displays recent activity section', () => {
    render(<HomePage />)
    
    expect(screen.getByText('Atividade Recente')).toBeInTheDocument()
  })

  test('renders without crashing for different user roles', () => {
    // Teste para ADMIN_EMPRESA
    mockUseAuth.mockReturnValue({
      user: {
        id: '2',
        name: 'Admin User',
        email: 'admin@empresa.com',
        role: 'ADMIN_EMPRESA',
        companyId: '1'
      },
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false
    })

    render(<HomePage />)
    expect(screen.getByText('Dashboard Principal')).toBeInTheDocument()
  })

  test('handles loading state', () => {
    mockUseAuth.mockReturnValue({
      user: null,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: true
    })

    render(<HomePage />)
    // Durante o carregamento, ainda deve renderizar a estrutura básica
    expect(screen.getByText('Dashboard Principal')).toBeInTheDocument()
  })
})
