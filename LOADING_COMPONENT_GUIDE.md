# 🔄 Componente Loading - Guia de Uso

O componente `Loading` é um componente unificado para todas as necessidades de loading do sistema.

## 📦 Importação

```tsx
import Loading, { 
  PageLoading, 
  CardLoading, 
  InlineLoading, 
  ButtonLoading, 
  OverlayLoading,
  RetornosLoading,
  ReservasLoading 
} from '@/components/Loading';
```

## 🎯 Tipos de Loading

### 1. **Page Loading** - Loading de página inteira
```tsx
// Uso básico
<PageLoading />

// Com mensagem personalizada
<PageLoading message="Carregando dashboard..." />

// Uso no componente
if (loading) {
  return <PageLoading message="Carregando dados..." />;
}
```

### 2. **Card Loading** - Loading para cards/seções
```tsx
// Em cards vazios
<div className="bg-white rounded-lg shadow-md">
  <CardLoading message="Carregando estatísticas..." />
</div>

// Condicionalmente
{loading ? (
  <CardLoading />
) : (
  <div>Conteúdo do card</div>
)}
```

### 3. **Inline Loading** - Loading pequeno inline
```tsx
// Em botões ou texto
<div className="flex items-center">
  <span>Processando</span>
  <InlineLoading />
</div>

// Com mensagem
<InlineLoading message="Salvando..." />
```

### 4. **Button Loading** - Loading específico para botões
```tsx
// Em botões de ação
<button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
  {loading ? <ButtonLoading /> : 'Salvar'}
</button>

// Com mensagem
<button disabled={loading}>
  {loading ? <ButtonLoading message="Salvando..." /> : 'Criar Retorno'}
</button>
```

### 5. **Overlay Loading** - Loading com sobreposição
```tsx
// Para operações importantes
{uploading && <OverlayLoading message="Fazendo upload do arquivo..." />}

// Para operações críticas
{processing && <OverlayLoading message="Processando pagamento..." />}
```

### 6. **Loading Específicos do Sistema**
```tsx
// Para páginas de retornos
<RetornosLoading />
<RetornosLoading message="Carregando retornos ativos..." />

// Para páginas de reservas
<ReservasLoading />
<ReservasLoading message="Carregando suas reservas..." />
```

## ⚙️ Propriedades Avançadas

### Componente Base Loading
```tsx
<Loading
  type="spinner"           // Tipo: spinner, page, inline, card, button, overlay
  size="md"               // Tamanho: sm, md, lg, xl
  message="Carregando..."  // Mensagem personalizada
  color="blue"            // Cor: blue, white, gray, green, red
  showIcon={true}         // Mostrar ícone temático (caminhão)
  className="my-4"        // Classes CSS adicionais
/>
```

## 🎨 Exemplos Práticos

### Dashboard Principal
```tsx
export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  
  if (loading) {
    return <PageLoading message="Carregando dashboard..." />;
  }
  
  return (
    <div>
      {/* Conteúdo do dashboard */}
    </div>
  );
}
```

### Lista de Retornos
```tsx
export default function RetornosList() {
  const [retornos, setRetornos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  if (loading) {
    return <RetornosLoading />;
  }
  
  if (retornos.length === 0) {
    return (
      <div className="text-center py-8">
        <p>Nenhum retorno encontrado</p>
      </div>
    );
  }
  
  return (
    <div>
      {retornos.map(retorno => (
        <div key={retorno.id}>
          {/* Card do retorno */}
        </div>
      ))}
    </div>
  );
}
```

### Formulário com Loading
```tsx
export default function RetornoForm() {
  const [saving, setSaving] = useState(false);
  
  const handleSubmit = async () => {
    setSaving(true);
    try {
      await createRetorno(data);
    } finally {
      setSaving(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Campos do formulário */}
      
      <button 
        type="submit" 
        disabled={saving}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        {saving ? <ButtonLoading /> : 'Criar Retorno'}
      </button>
      
      {saving && <OverlayLoading message="Criando retorno..." />}
    </form>
  );
}
```

### Cards de Estatísticas
```tsx
export default function StatsCard({ title, loading, data }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      
      {loading ? (
        <CardLoading />
      ) : (
        <div>
          <p className="text-3xl font-bold">{data.value}</p>
          <p className="text-gray-600">{data.description}</p>
        </div>
      )}
    </div>
  );
}
```

### Lista com Loading Inline
```tsx
export default function ItemList() {
  const [items, setItems] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
      
      {loadingMore && (
        <div className="text-center py-4">
          <InlineLoading message="Carregando mais itens..." />
        </div>
      )}
    </div>
  );
}
```

## 🎯 Boas Práticas

1. **Use os componentes pré-configurados** quando possível
2. **PageLoading** para carregamento inicial de páginas
3. **CardLoading** para seções específicas
4. **ButtonLoading** para ações em botões
5. **OverlayLoading** apenas para operações críticas
6. **Sempre inclua mensagens descritivas** para melhor UX
7. **Use o ícone temático** (caminhão) em contextos do marketplace

## 🔧 Customização

O componente é totalmente customizável via props e classes CSS, mantendo consistência visual em todo o sistema.
