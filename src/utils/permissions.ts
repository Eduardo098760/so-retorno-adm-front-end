// Sistema de permissões centralizado
export type UserRole = 'SUPER_ADMIN' | 'ADMIN_EMPRESA' | 'USUARIO_COMUM';

export type Permission = 
  // Permissões de Plataforma (apenas SUPER_ADMIN - Gerente da Plataforma)
  | 'view_all_companies'           // Ver todas as empresas da plataforma
  | 'manage_all_companies'         // Gerenciar todas as empresas
  | 'view_all_clients'             // Ver todos os clientes de todas as empresas
  | 'manage_system_settings'       // Configurações globais da plataforma
  | 'view_system_reports'          // Relatórios consolidados da plataforma
  | 'manage_user_roles'            // Gerenciar roles de todos os usuários
  | 'view_support_tickets'         // Ver todos os tickets de suporte
  | 'manage_support_tickets'       // Gerenciar suporte para todas as empresas
  | 'view_platform_analytics'      // Analytics da plataforma completa
  | 'manage_platform_billing'      // Faturamento da plataforma
  
  // Permissões de Empresa (ADMIN_EMPRESA - apenas da sua empresa)
  | 'view_company_data'            // Ver dados da própria empresa
  | 'manage_company_data'          // Gerenciar dados da própria empresa
  | 'view_company_clients'         // Ver clientes da própria empresa
  | 'manage_company_clients'       // Gerenciar clientes da própria empresa
  | 'view_company_reports'         // Relatórios da própria empresa
  | 'manage_company_users'         // Gerenciar usuários da própria empresa
  | 'view_company_finance'         // Financeiro da própria empresa
  | 'manage_company_permissions'   // Gerenciar permissões dos usuários da empresa
  | 'create_company_access'        // Criar acessos para usuários da empresa
  
  // Permissões Básicas (USUARIO_COMUM - acesso limitado)
  | 'view_dashboard'               // Ver dashboard básico
  | 'view_profile'                 // Ver próprio perfil
  | 'edit_profile'                 // Editar próprio perfil
  | 'view_notifications'           // Ver notificações
  | 'view_assigned_tasks';         // Ver tarefas atribuídas

// Mapeamento de permissões por role
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  // SUPER_ADMIN - Gerente da Plataforma (VOCÊ)
  // Tem acesso COMPLETO a toda a plataforma, todas as empresas e todos os dados
  SUPER_ADMIN: [
    // Permissões de Plataforma (exclusivas do gerente)
    'view_all_companies',
    'manage_all_companies',
    'view_all_clients', 
    'manage_system_settings',
    'view_system_reports',
    'manage_user_roles',
    'view_support_tickets',
    'manage_support_tickets',
    'view_platform_analytics',
    'manage_platform_billing',
    
    // Permissões de Empresa (pode acessar qualquer empresa)
    'view_company_data',
    'manage_company_data',
    'view_company_clients',
    'manage_company_clients',
    'view_company_reports',
    'manage_company_users',
    'view_company_finance',
    'manage_company_permissions',
    'create_company_access',
    
    // Permissões básicas
    'view_dashboard',
    'view_profile',
    'edit_profile',
    'view_notifications',
    'view_assigned_tasks'
  ],
  
  // ADMIN_EMPRESA - Administrador de Empresa
  // Vê e gerencia APENAS a própria empresa e seus dados
  ADMIN_EMPRESA: [
    // Permissões da própria empresa apenas
    'view_company_data',
    'manage_company_data',
    'view_company_clients',
    'manage_company_clients',
    'view_company_reports',
    'manage_company_users',
    'view_company_finance',
    'manage_company_permissions',
    'create_company_access',
    
    // Permissões básicas
    'view_dashboard',
    'view_profile',
    'edit_profile',
    'view_notifications',
    'view_assigned_tasks'
  ],
  
  // USUARIO_COMUM - Usuário da Empresa
  // Acesso muito limitado, apenas o que for permitido pelo ADMIN_EMPRESA
  USUARIO_COMUM: [
    // Apenas permissões básicas
    'view_dashboard',
    'view_profile',
    'edit_profile',
    'view_notifications',
    'view_assigned_tasks'
  ]
};

// Função principal para verificar permissões
export function canAccess(userRole: UserRole, permission: Permission, userCompanyId?: string, targetCompanyId?: string): boolean {
  // Verificar se o role tem a permissão
  if (!ROLE_PERMISSIONS[userRole].includes(permission)) {
    return false;
  }
  
  // SUPER_ADMIN sempre tem acesso a tudo
  if (userRole === 'SUPER_ADMIN') {
    return true;
  }
  
  // Para permissões de empresa, verificar se é da mesma empresa
  const companyPermissions: Permission[] = [
    'view_company_data',
    'manage_company_data', 
    'view_company_clients',
    'manage_company_clients',
    'view_company_reports',
    'manage_company_users',
    'view_company_finance',
    'manage_company_permissions'
  ];
  
  if (companyPermissions.includes(permission)) {
    // Se não forneceu IDs de empresa, assumir que é da própria empresa
    if (!userCompanyId || !targetCompanyId) {
      return true;
    }
    
    // Verificar se é da mesma empresa
    return userCompanyId === targetCompanyId;
  }
  
  return true;
}

// Função para verificar múltiplas permissões
export function canAccessMultiple(userRole: UserRole, permissions: Permission[], userCompanyId?: string, targetCompanyId?: string): boolean {
  return permissions.every(permission => canAccess(userRole, permission, userCompanyId, targetCompanyId));
}

// Função para verificar se pode acessar qualquer uma das permissões
export function canAccessAny(userRole: UserRole, permissions: Permission[], userCompanyId?: string, targetCompanyId?: string): boolean {
  return permissions.some(permission => canAccess(userRole, permission, userCompanyId, targetCompanyId));
}

// Função para filtrar dados baseado em permissões
export function filterByPermissions<T extends { companyId?: string }>(
  data: T[],
  userRole: UserRole,
  userCompanyId?: string
): T[] {
  if (userRole === 'SUPER_ADMIN') {
    return data; // Super admin vê tudo
  }
  
  if (userRole === 'ADMIN_EMPRESA' && userCompanyId) {
    return data.filter(item => item.companyId === userCompanyId);
  }
  
  return []; // Usuario comum não vê dados de empresa por padrão
}

// Função para obter permissões de um role
export function getRolePermissions(userRole: UserRole): Permission[] {
  return ROLE_PERMISSIONS[userRole];
}

// Função para verificar se um role é superior a outro
export function isRoleHigherThan(role1: UserRole, role2: UserRole): boolean {
  const hierarchy: Record<UserRole, number> = {
    'SUPER_ADMIN': 3,
    'ADMIN_EMPRESA': 2,
    'USUARIO_COMUM': 1
  };
  
  return hierarchy[role1] > hierarchy[role2];
}
