# 💰 Tabela de Preços - Regras de Cálculo

## 📋 Resumo das Regras Implementadas

### 🔧 **Fórmula de Cálculo**

```javascript
const preco = emRota 
  ? distancia_total * valor_km 
  : valor_saida + (distancia_total > 40 ? (distancia_total - 40) * valor_km : 0)
```

### 📊 **Cenários de Cobrança**

#### 🚛 **Em Rota = false (Fora de Rota)**
- **Valor Base**: Cobra o `valor_saida` (cobre até 40km)
- **KM Adicional**: Se distância > 40km, cobra `(distância - 40) × valor_km`
- **Exemplo**: 
  - Distância: 60km
  - Valor Saída: R$ 80,00
  - Valor/KM: R$ 3,00
  - **Cálculo**: R$ 80,00 + (60-40) × R$ 3,00 = **R$ 140,00**

#### 🛣️ **Em Rota = true (Em Rota)**
- **Valor Total**: `distância_total × valor_km`
- **Sem valor de saída**
- **Exemplo**:
  - Distância: 60km  
  - Valor/KM: R$ 2,50
  - **Cálculo**: 60 × R$ 2,50 = **R$ 150,00**

## 🏗️ **Implementação no Backend**

### 📝 **Campos da Tabela `TabelaPreco`**

```sql
CREATE TABLE tabela_preco (
  id VARCHAR PRIMARY KEY,
  categoria VARCHAR NOT NULL,        -- 'Leve', 'Pesado', 'Plataforma', 'Munck'
  tipo_veiculo VARCHAR NOT NULL,     -- 'Carro', 'Moto', 'Caminhão'
  valor_saida DECIMAL(10,2) NOT NULL,-- Valor fixo (até 40km)
  valor_km DECIMAL(10,2) NOT NULL,   -- Valor por km adicional/total
  em_rota BOOLEAN NOT NULL,          -- true = em rota, false = fora de rota
  ativo BOOLEAN DEFAULT true,        -- Status ativo/inativo
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 🔧 **Endpoint para Calcular Preço**

```typescript
// POST /corridas - Criar corrida com cálculo automático
async function criarCorrida(dados: CriarCorridaDto) {
  const { origem, destino, categoria, tipo_veiculo } = dados;
  
  // 1. Calcular distância entre origem e destino
  const distancia = await calcularDistancia(origem, destino);
  
  // 2. Buscar preço na tabela
  const tabelaPreco = await this.tabelaPrecoRepository.findOne({
    where: { categoria, tipo_veiculo, ativo: true }
  });
  
  // 3. Calcular preço usando a fórmula
  const preco = tabelaPreco.emRota 
    ? distancia * tabelaPreco.valorKm
    : tabelaPreco.valorSaida + (distancia > 40 ? (distancia - 40) * tabelaPreco.valorKm : 0);
  
  // 4. Criar corrida com preço calculado
  const corrida = await this.corridaRepository.save({
    ...dados,
    distancia,
    preco,
    tabela_preco_id: tabelaPreco.id
  });
  
  return corrida;
}
```

## 🎯 **Rotas da API para Tabela de Preços**

### 📋 **CRUD Completo**

```typescript
// GET /admin/pricing - Listar todos os preços
GET /admin/pricing

// POST /admin/pricing - Criar novo preço
POST /admin/pricing
Body: {
  "categoria": "Leve",
  "tipoVeiculo": "Carro",
  "valorSaida": 80.00,
  "valorKm": 3.00,
  "emRota": false,
  "ativo": true
}

// PUT /admin/pricing/:id - Editar preço
PUT /admin/pricing/123
Body: { ...campos_atualizados }

// PATCH /admin/pricing/:id/status - Ativar/Desativar
PATCH /admin/pricing/123/status
Body: { "ativo": false }

// DELETE /admin/pricing/:id - Excluir preço
DELETE /admin/pricing/123
```

## 📱 **Frontend - Página Implementada**

### ✅ **Funcionalidades Criadas**

- ✅ **CRUD Completo** - Criar, listar, editar, excluir preços
- ✅ **Calculadora Interativa** - Simula cálculos em tempo real
- ✅ **Validação de Campos** - Formulário com validações
- ✅ **Status Ativo/Inativo** - Controle de preços ativos
- ✅ **Exemplos Visuais** - Mostra cálculo para 50km
- ✅ **Explicação das Regras** - Interface educativa

### 🔗 **Acesso**
- **URL**: `http://localhost:3003/pricing`
- **Navegação**: Admin Dashboard → Tabela de Preços

## 🚀 **Próximos Passos**

1. **Implementar Backend**: Criar as rotas da API no NestJS
2. **Integração com Google Maps**: Para calcular distâncias reais
3. **Histórico de Preços**: Manter versões antigas dos preços
4. **Regras Especiais**: Horários noturnos, feriados, etc.
5. **Cache de Cálculos**: Otimizar performance

## 💡 **Dicas de Uso**

- **Teste a Calculadora**: Use distâncias diferentes para ver os cálculos
- **Configure Múltiplas Categorias**: Crie preços para cada tipo de guincho
- **Mantenha Ativos**: Apenas preços ativos são usados nos cálculos
- **Monitore Exemplos**: A coluna "Exemplo (50km)" mostra cálculos rápidos
