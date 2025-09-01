import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Sidebar from '@/components/Sidebar'

// Mock do Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
}))

describe('Sidebar', () => {
  const defaultProps = {
    isCollapsed: false,
    onToggle: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders sidebar with navigation items', () => {
    render(<Sidebar {...defaultProps} />)
    
    expect(screen.getByText('Dashboard')).toBeDefined()
    expect(screen.getByText('Empresas')).toBeDefined()
    expect(screen.getByText('Clientes')).toBeDefined()
    expect(screen.getByText('Motoristas')).toBeDefined()
    expect(screen.getByText('Corridas')).toBeDefined()
  })

  test('shows user info section', () => {
    render(<Sidebar {...defaultProps} />)
    
    expect(screen.getByText('Test User')).toBeDefined()
    expect(screen.getByText('test@example.com')).toBeDefined()
  })

  test('toggle button works', async () => {
    const user = userEvent.setup()
    const mockToggle = jest.fn()
    
    render(<Sidebar {...defaultProps} onToggle={mockToggle} />)
    
    const toggleButton = screen.getByLabelText(/toggle sidebar/i)
    await user.click(toggleButton)
    
    expect(mockToggle).toHaveBeenCalledTimes(1)
  })

  test('renders collapsed state correctly', () => {
    render(<Sidebar {...defaultProps} isCollapsed={true} />)
    
    // No collapsed state, should still show navigation items
    expect(screen.getByText('Dashboard')).toBeDefined()
  })

  test('logout button exists', () => {
    render(<Sidebar {...defaultProps} />)
    
    const logoutButton = screen.getByText('Sair')
    expect(logoutButton).toBeDefined()
  })

  test('navigation items have correct icons', () => {
    render(<Sidebar {...defaultProps} />)
    
    // Verificar se os ícones estão sendo renderizados (via data-testid dos mocks)
    expect(screen.getByTestId('fa-chart')).toBeDefined()
    expect(screen.getByTestId('fa-building')).toBeDefined()
    expect(screen.getByTestId('fa-users')).toBeDefined()
  })

  test('shows super admin specific items', () => {
    render(<Sidebar {...defaultProps} />)
    
    // Super admin deve ver todas as opções
    expect(screen.getByText('Configurações')).toBeDefined()
    expect(screen.getByText('Relatórios')).toBeDefined()
  })
})
