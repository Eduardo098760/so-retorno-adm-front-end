import {
  canAccess,
  canAccessMultiple,
  canAccessAny,
  filterByPermissions,
  getRolePermissions,
  isRoleHigherThan
} from '@/utils/permissions'
import type { UserRole, Permission } from '@/utils/permissions'

describe('Permissions Utility', () => {
  describe('canAccess', () => {
    test('SUPER_ADMIN has access to all permissions', () => {
      expect(canAccess('SUPER_ADMIN', 'view_all_companies')).toBe(true)
      expect(canAccess('SUPER_ADMIN', 'manage_system_settings')).toBe(true)
      expect(canAccess('SUPER_ADMIN', 'view_company_data')).toBe(true)
      expect(canAccess('SUPER_ADMIN', 'view_dashboard')).toBe(true)
    })

    test('ADMIN_EMPRESA has correct permissions', () => {
      expect(canAccess('ADMIN_EMPRESA', 'view_company_data')).toBe(true)
      expect(canAccess('ADMIN_EMPRESA', 'manage_company_data')).toBe(true)
      expect(canAccess('ADMIN_EMPRESA', 'view_dashboard')).toBe(true)
      expect(canAccess('ADMIN_EMPRESA', 'view_all_companies')).toBe(false)
      expect(canAccess('ADMIN_EMPRESA', 'manage_system_settings')).toBe(false)
    })

    test('USUARIO_COMUM has limited permissions', () => {
      expect(canAccess('USUARIO_COMUM', 'view_dashboard')).toBe(true)
      expect(canAccess('USUARIO_COMUM', 'view_profile')).toBe(true)
      expect(canAccess('USUARIO_COMUM', 'edit_profile')).toBe(true)
      expect(canAccess('USUARIO_COMUM', 'view_company_data')).toBe(false)
      expect(canAccess('USUARIO_COMUM', 'manage_system_settings')).toBe(false)
    })

    test('company-specific permissions work correctly', () => {
      // Same company access
      expect(canAccess('ADMIN_EMPRESA', 'view_company_data', '1', '1')).toBe(true)
      expect(canAccess('ADMIN_EMPRESA', 'manage_company_data', '1', '1')).toBe(true)
      
      // Different company access should be denied
      expect(canAccess('ADMIN_EMPRESA', 'view_company_data', '1', '2')).toBe(false)
      expect(canAccess('ADMIN_EMPRESA', 'manage_company_data', '1', '2')).toBe(false)
    })
  })

  describe('canAccessMultiple', () => {
    test('returns true when user has all permissions', () => {
      const permissions: Permission[] = ['view_dashboard', 'view_profile']
      expect(canAccessMultiple('USUARIO_COMUM', permissions)).toBe(true)
    })

    test('returns false when user lacks any permission', () => {
      const permissions: Permission[] = ['view_dashboard', 'manage_system_settings']
      expect(canAccessMultiple('USUARIO_COMUM', permissions)).toBe(false)
    })
  })

  describe('canAccessAny', () => {
    test('returns true when user has at least one permission', () => {
      const permissions: Permission[] = ['view_dashboard', 'manage_system_settings']
      expect(canAccessAny('USUARIO_COMUM', permissions)).toBe(true)
    })

    test('returns false when user has no permissions', () => {
      const permissions: Permission[] = ['manage_system_settings', 'view_all_companies']
      expect(canAccessAny('USUARIO_COMUM', permissions)).toBe(false)
    })
  })

  describe('filterByPermissions', () => {
    const mockData = [
      { id: '1', name: 'Item 1', companyId: '1' },
      { id: '2', name: 'Item 2', companyId: '2' },
      { id: '3', name: 'Item 3', companyId: '1' },
    ]

    test('SUPER_ADMIN sees all data', () => {
      const filtered = filterByPermissions(mockData, 'SUPER_ADMIN', '1')
      expect(filtered).toHaveLength(3)
    })

    test('ADMIN_EMPRESA sees only their company data', () => {
      const filtered = filterByPermissions(mockData, 'ADMIN_EMPRESA', '1')
      expect(filtered).toHaveLength(2)
      expect(filtered.every(item => item.companyId === '1')).toBe(true)
    })

    test('USUARIO_COMUM sees no company data by default', () => {
      const filtered = filterByPermissions(mockData, 'USUARIO_COMUM', '1')
      expect(filtered).toHaveLength(0)
    })
  })

  describe('getRolePermissions', () => {
    test('returns correct permissions for each role', () => {
      const superAdminPerms = getRolePermissions('SUPER_ADMIN')
      const adminEmpresaPerms = getRolePermissions('ADMIN_EMPRESA')
      const usuarioComumPerms = getRolePermissions('USUARIO_COMUM')

      expect(superAdminPerms.length).toBeGreaterThan(adminEmpresaPerms.length)
      expect(adminEmpresaPerms.length).toBeGreaterThan(usuarioComumPerms.length)
      
      expect(superAdminPerms).toContain('view_all_companies')
      expect(adminEmpresaPerms).toContain('view_company_data')
      expect(usuarioComumPerms).toContain('view_dashboard')
    })
  })

  describe('isRoleHigherThan', () => {
    test('correctly compares role hierarchy', () => {
      expect(isRoleHigherThan('SUPER_ADMIN', 'ADMIN_EMPRESA')).toBe(true)
      expect(isRoleHigherThan('SUPER_ADMIN', 'USUARIO_COMUM')).toBe(true)
      expect(isRoleHigherThan('ADMIN_EMPRESA', 'USUARIO_COMUM')).toBe(true)
      
      expect(isRoleHigherThan('ADMIN_EMPRESA', 'SUPER_ADMIN')).toBe(false)
      expect(isRoleHigherThan('USUARIO_COMUM', 'ADMIN_EMPRESA')).toBe(false)
      expect(isRoleHigherThan('USUARIO_COMUM', 'SUPER_ADMIN')).toBe(false)
    })

    test('same roles are not higher than each other', () => {
      expect(isRoleHigherThan('SUPER_ADMIN', 'SUPER_ADMIN')).toBe(false)
      expect(isRoleHigherThan('ADMIN_EMPRESA', 'ADMIN_EMPRESA')).toBe(false)
      expect(isRoleHigherThan('USUARIO_COMUM', 'USUARIO_COMUM')).toBe(false)
    })
  })
})
