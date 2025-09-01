# Admin Dashboard - Plataforma de Guincho

## 🚀 Funcionalidades Implementadas

### 1. **Sistema de Autenticação**
- Login de administrador com JWT
- Middleware de proteção de rotas
- Gerenciamento de sessão
- Página: `/login`

### 2. **Gerenciamento de Motoristas**
- ✅ Listar todos os motoristas
- ✅ Cadastrar novo motorista
- ✅ Editar dados do motorista
- ✅ Ativar/Desativar motorista
- ✅ Excluir motorista
- Página: `/drivers`

**Campos do cadastro:**
- Nome, Email, Telefone
- Número da CNH
- Tipo de guincho (leve, pesado, plataforma, munck)
- Status (ativo/inativo)

### 3. **Gerenciamento de Clientes**
- ✅ Listar todos os clientes
- ✅ Cadastrar novo cliente
- ✅ Editar dados do cliente
- ✅ Ativar/Desativar cliente
- ✅ Excluir cliente
- Página: `/clients`

**Campos do cadastro:**
- Nome, Email, Telefone
- CPF
- Status (ativo/inativo)
- Histórico de corridas e gastos

### 4. **Gerenciamento de Corridas**
- ✅ Listar todas as corridas
- ✅ Criar corrida manual (agendamento pelo admin)
- ✅ Alterar status da corrida
- ✅ Cancelar corrida
- ✅ Filtros e busca
- Página: `/rides`

**Funcionalidades:**
- Atribuição automática ou manual de motorista
- Controle de status (pendente → aceita → em andamento → concluída)
- Agendamento para data/hora específica
- Seleção de tipo de guincho

### 5. **Sistema de Repasses**
- ✅ Listar repasses
- ✅ Criar repasse manual para motoristas
- ✅ Marcar repasse como pago
- ✅ Cancelar repasse
- ✅ Seleção de corridas por motorista
- Página: `/payouts`

**Funcionalidades:**
- Cálculo automático de valores
- Controle de status (pendente/pago/cancelado)
- Histórico de pagamentos
- Agrupamento por período

### 6. **Relatórios Financeiros**
- ✅ Dashboard com métricas principais
- ✅ Filtro por período
- ✅ Indicadores financeiros
- ✅ Top motoristas
- ✅ Status das corridas
- Página: `/reports`

**Métricas disponíveis:**
- Total de corridas e receita
- Take rate e margem líquida
- Valor médio por corrida
- Ranking de motoristas
- Análise de status das corridas

## 🛠️ Tecnologias Utilizadas

- **Frontend:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **State Management:** TanStack Query (React Query)
- **HTTP Client:** Axios
- **Language:** TypeScript
- **Authentication:** JWT

## 📂 Estrutura do Projeto

```
admin-dashboard/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Dashboard principal
│   │   ├── login/page.tsx           # Página de login
│   │   ├── drivers/page.tsx         # Gerenciamento de motoristas
│   │   ├── clients/page.tsx         # Gerenciamento de clientes
│   │   ├── rides/page.tsx           # Gerenciamento de corridas
│   │   ├── payouts/page.tsx         # Sistema de repasses
│   │   ├── reports/page.tsx         # Relatórios financeiros
│   │   ├── layout.tsx               # Layout da aplicação
│   │   └── globals.css              # Estilos globais
│   ├── components/
│   │   ├── Layout.tsx               # Componente de layout
│   │   ├── RideTable.tsx            # Tabela de corridas
│   │   ├── DriverTable.tsx          # Tabela de motoristas
│   │   ├── ClientTable.tsx          # Tabela de clientes
│   │   └── Map.tsx                  # Componente de mapa
│   ├── hooks/
│   │   ├── useAuth.tsx              # Hook de autenticação
│   │   └── useWebSocket.ts          # Hook para WebSocket
│   └── services/
│       └── api.ts                   # Configuração do Axios
├── middleware.ts                    # Middleware de autenticação
├── tailwind.config.js              # Configuração do Tailwind
└── package.json
```

## 🚀 Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar em modo desenvolvimento
```bash
npm run dev
```

### 3. Acessar a aplicação
- Frontend: http://localhost:3002
- Certifique-se que o backend NestJS está rodando em http://localhost:3000

## 🔗 Endpoints da API (Backend Necessário)

### Autenticação
- `POST /auth/admin/login` - Login do administrador
- `GET /auth/profile` - Perfil do usuário logado

### Motoristas
- `GET /admin/drivers` - Listar motoristas
- `POST /admin/drivers` - Cadastrar motorista
- `PUT /admin/drivers/:id` - Editar motorista
- `PATCH /admin/drivers/:id/status` - Alterar status
- `DELETE /admin/drivers/:id` - Excluir motorista

### Clientes
- `GET /admin/clients` - Listar clientes
- `POST /admin/clients` - Cadastrar cliente
- `PUT /admin/clients/:id` - Editar cliente
- `PATCH /admin/clients/:id/status` - Alterar status
- `DELETE /admin/clients/:id` - Excluir cliente

### Corridas
- `GET /admin/rides` - Listar corridas
- `POST /admin/rides` - Criar corrida
- `PATCH /admin/rides/:id/status` - Alterar status
- `PATCH /admin/rides/:id/cancel` - Cancelar corrida

### Repasses
- `GET /admin/payouts` - Listar repasses
- `POST /admin/payouts` - Criar repasse
- `PATCH /admin/payouts/:id/pay` - Marcar como pago
- `PATCH /admin/payouts/:id/cancel` - Cancelar repasse

### Relatórios
- `GET /admin/reports/finance` - Relatórios financeiros

## 📋 Funcionalidades por Página

### Dashboard Principal (`/`)
- Cards com resumo das principais métricas
- Links para todas as seções
- Visão geral do sistema

### Login (`/login`)
- Autenticação JWT
- Formulário responsivo
- Redirecionamento automático

### Motoristas (`/drivers`)
- Tabela com todos os motoristas
- Formulário de cadastro/edição
- Ações: editar, ativar/desativar, excluir
- Filtros e busca

### Clientes (`/clients`)
- Tabela com todos os clientes
- Formulário de cadastro/edição
- Histórico de corridas e gastos
- Ações: editar, ativar/desativar, excluir

### Corridas (`/rides`)
- Tabela com todas as corridas
- Criação manual de corridas
- Controle de status
- Atribuição de motoristas
- Cancelamento de corridas

### Repasses (`/payouts`)
- Gestão de pagamentos aos motoristas
- Seleção de corridas por período
- Controle de status (pendente/pago)
- Histórico de pagamentos

### Relatórios (`/reports`)
- Métricas financeiras detalhadas
- Filtros por período
- Gráficos e indicadores
- Análise de performance

## 🔒 Segurança

- Autenticação JWT obrigatória
- Middleware de proteção de rotas
- Validação de permissões
- Headers de autorização automáticos

## 🎨 Interface

- Design responsivo com Tailwind CSS
- Tema profissional em tons de cinza/azul
- Tabelas interativas
- Formulários intuitivos
- Feedback visual para ações

---

**Status:** ✅ Todas as funcionalidades principais implementadas e prontas para uso!
