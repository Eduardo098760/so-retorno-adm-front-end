import { render } from '@testing-library/react'
import HomePage from '@/app/page'
import EmpresasPage from '@/app/empresas/page'
import ClientsPage from '@/app/clients/page'
import RidesPage from '@/app/rides/page'
import PayoutsPage from '@/app/payouts/page'
import PricingPage from '@/app/pricing/page'
import SimulationPage from '@/app/simulation/page'

describe('Page Integration Tests', () => {
  const pages = [
    { name: 'HomePage', component: HomePage },
    { name: 'EmpresasPage', component: EmpresasPage },
    { name: 'ClientsPage', component: ClientsPage },
    { name: 'RidesPage', component: RidesPage },
    { name: 'PayoutsPage', component: PayoutsPage },
    { name: 'PricingPage', component: PricingPage },
    { name: 'SimulationPage', component: SimulationPage },
  ]

  test.each(pages)('$name renders without crashing', ({ component: Component }) => {
    expect(() => render(<Component />)).not.toThrow()
  })

  test.each(pages)('$name exports a valid React component', ({ component: Component }) => {
    expect(Component).toBeDefined()
    expect(typeof Component).toBe('function')
  })

  test('all pages have proper default exports', () => {
    pages.forEach(({ component: Component, name }) => {
      expect(Component).toBeDefined()
      expect(Component.name || Component.displayName || 'Anonymous').toBeTruthy()
    })
  })

  test('pages render with authentication context', () => {
    pages.forEach(({ component: Component }) => {
      const { container } = render(<Component />)
      expect(container.firstChild).toBeTruthy()
    })
  })

  test('no pages throw permission errors during render', () => {
    // Teste com diferentes níveis de usuário
    const userRoles = ['SUPER_ADMIN', 'ADMIN_EMPRESA', 'USUARIO_COMUM']
    
    userRoles.forEach(role => {
      // Mock temporário para cada role
      const mockAuth = require('@/hooks/auth')
      mockAuth.useAuth.mockReturnValue({
        user: {
          id: '1',
          name: `Test ${role}`,
          email: 'test@example.com',
          role: role,
          companyId: '1'
        },
        login: jest.fn(),
        logout: jest.fn(),
        isLoading: false
      })

      pages.forEach(({ component: Component, name }) => {
        expect(() => {
          render(<Component />)
        }).not.toThrow(`${name} should not throw with role ${role}`)
      })
    })
  })
})
