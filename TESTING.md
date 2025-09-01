# 🧪 Testes para o Admin Dashboard

Este projeto incluí uma suite completa de testes para todas as páginas e funcionalidades principais.

## 📋 Estrutura de Testes

```
src/__tests__/
├── pages/           # Testes das páginas principais
│   ├── home.test.tsx
│   ├── empresas.test.tsx
│   ├── clients.test.tsx
│   ├── rides.test.tsx
│   ├── payouts.test.tsx
│   ├── pricing.test.tsx
│   └── simulation.test.tsx
├── components/      # Testes dos componentes
│   └── sidebar.test.tsx
├── utils/          # Testes dos utilitários
│   └── permissions.test.ts
└── integration/    # Testes de integração
    └── pages.test.tsx
```

## 🎯 Cobertura de Testes

### Páginas Testadas:
- ✅ **Dashboard Principal** (`/`) - Estatísticas, ações rápidas, atividade recente
- ✅ **Empresas** (`/empresas`) - Listagem, busca, filtros, CRUD operations
- ✅ **Clientes** (`/clients`) - Gerenciamento de clientes, estatísticas
- ✅ **Corridas** (`/rides`) - Visualização de corridas, filtros por status
- ✅ **Pagamentos** (`/payouts`) - Pagamentos para motoristas, aprovações
- ✅ **Configuração de Preços** (`/pricing`) - Regras de preço, simulador
- ✅ **Simulador** (`/simulation`) - Simulação de corridas e rotas

### Componentes Testados:
- ✅ **Sidebar** - Navegação, permissões, toggle, logout

### Utilitários Testados:
- ✅ **Sistema de Permissões** - Todos os métodos e validações

## 🚀 Como Executar os Testes

### Executar todos os testes:
```bash
npm test
```

### Executar testes em modo watch:
```bash
npm run test:watch
```

### Executar testes com relatório de cobertura:
```bash
npm run test:coverage
```

### Executar testes para CI/CD:
```bash
npm run test:ci
```

## 🔧 Configuração

Os testes usam:
- **Jest** - Framework de testes
- **React Testing Library** - Testes de componentes React
- **@testing-library/jest-dom** - Matchers customizados
- **@testing-library/user-event** - Simulação de interações do usuário

### Mocks Configurados:
- `@/hooks/auth` - Hook de autenticação mockado
- `next/navigation` - Router do Next.js mockado
- `react-icons/fa` - Ícones mockados para performance

## 📊 Tipos de Testes

### 1. Testes de Renderização
Verificam se os componentes renderizam sem erros:
```typescript
test('renders dashboard title', () => {
  render(<HomePage />)
  expect(screen.getByText('Dashboard Principal')).toBeDefined()
})
```

### 2. Testes de Interação
Testam interações do usuário:
```typescript
test('search functionality works', async () => {
  const user = userEvent.setup()
  render(<EmpresasPage />)
  
  const searchInput = screen.getByPlaceholderText(/buscar empresa/i)
  await user.type(searchInput, 'Guincho')
  
  expect(screen.getByText('Guincho São Paulo')).toBeDefined()
})
```

### 3. Testes de Permissões
Verificam controle de acesso:
```typescript
test('SUPER_ADMIN has access to all permissions', () => {
  expect(canAccess('SUPER_ADMIN', 'view_all_companies')).toBe(true)
  expect(canAccess('SUPER_ADMIN', 'manage_system_settings')).toBe(true)
})
```

### 4. Testes de Integração
Testam o funcionamento conjunto dos componentes:
```typescript
test('all pages render without crashing', () => {
  pages.forEach(({ component: Component }) => {
    expect(() => render(<Component />)).not.toThrow()
  })
})
```

## 🎭 Dados de Teste

Todos os testes usam dados mock realistas que simulam:
- Empresas de guincho e reboque
- Clientes com diferentes status
- Corridas com diversos estados
- Pagamentos em diferentes fases
- Regras de preço variadas

## 🛡️ Verificações de Segurança

Os testes incluem verificações para:
- Controle de acesso baseado em roles
- Validação de permissões por página
- Proteção contra renderização não autorizada
- Validação de dados sensíveis

## 📈 Relatórios

O comando `npm run test:coverage` gera relatórios em:
- Terminal (resumo)
- `coverage/lcov-report/index.html` (relatório web detalhado)
- `coverage/` (arquivos de cobertura para CI/CD)

## 🔍 Debugging

Para debuggar testes:
1. Use `screen.debug()` para ver o DOM renderizado
2. Use `console.log` dentro dos testes (temporariamente)
3. Execute testes individuais: `npm test -- --testNamePattern="nome do teste"`

## ✨ Boas Práticas Implementadas

- **Isolamento**: Cada teste é independente
- **Mocks Consistentes**: Configuração centralizada de mocks
- **Dados Realistas**: Simulação próxima da produção
- **Cobertura Abrangente**: Testes para happy path e edge cases
- **Performance**: Mocks otimizados para velocidade
- **Manutenibilidade**: Estrutura clara e documentada
