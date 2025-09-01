import '@testing-library/jest-dom'

// Mock do useAuth hook sem importar o módulo real
// Mock do useAuth hook sem importar o módulo real
const mockAuthData = {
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
}

jest.doMock('@/hooks/auth', () => ({
  useAuth: jest.fn(() => mockAuthData)
}))

// Mock do Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    pathname: '/',
    query: {},
    asPath: '/'
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}))

// Mock do react-icons
jest.mock('react-icons/fa', () => ({
  FaBuilding: () => <div data-testid="fa-building">Building Icon</div>,
  FaPlus: () => <div data-testid="fa-plus">Plus Icon</div>,
  FaEdit: () => <div data-testid="fa-edit">Edit Icon</div>,
  FaTrash: () => <div data-testid="fa-trash">Trash Icon</div>,
  FaEye: () => <div data-testid="fa-eye">Eye Icon</div>,
  FaUsers: () => <div data-testid="fa-users">Users Icon</div>,
  FaMapMarkerAlt: () => <div data-testid="fa-map-marker">Map Marker Icon</div>,
  FaCar: () => <div data-testid="fa-car">Car Icon</div>,
  FaRoute: () => <div data-testid="fa-route">Route Icon</div>,
  FaMoneyBillWave: () => <div data-testid="fa-money">Money Icon</div>,
  FaChartLine: () => <div data-testid="fa-chart">Chart Icon</div>,
  FaCog: () => <div data-testid="fa-cog">Cog Icon</div>,
  FaFileAlt: () => <div data-testid="fa-file">File Icon</div>,
  FaBell: () => <div data-testid="fa-bell">Bell Icon</div>,
  FaSignOutAlt: () => <div data-testid="fa-signout">Signout Icon</div>,
  FaBars: () => <div data-testid="fa-bars">Bars Icon</div>,
  FaTimes: () => <div data-testid="fa-times">Times Icon</div>
}))

// Suprimir warnings de console durante os testes
const originalError = console.error
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is no longer supported')
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterAll(() => {
  console.error = originalError
})
