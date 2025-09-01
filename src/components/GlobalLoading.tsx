import { useAppData } from '@/contexts/AppContext';
import { PageLoading } from './Loading';

interface GlobalLoadingProps {
  children: React.ReactNode;
}

export default function GlobalLoading({ children }: GlobalLoadingProps) {
  const { loading, error, isOnline, refreshData } = useAppData();

  // Se ainda está carregando pela primeira vez
  if (loading) {
    return <PageLoading />;
  }

  // Se há erro de conexão, mostrar na parte superior
  if (error && !isOnline) {
    return (
      <div className="min-h-screen bg-gray-100">
        {/* Banner de erro */}
        <div className="bg-yellow-50 border-b border-yellow-200 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-800">
                  <span className="font-medium">Modo Offline:</span> {error}
                </p>
              </div>
            </div>
            <button
              onClick={refreshData}
              className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 text-sm"
            >
              Tentar Reconectar
            </button>
          </div>
        </div>
        
        {/* Conteúdo da aplicação */}
        <div className="pt-0">
          {children}
        </div>
      </div>
    );
  }

  // Funcionamento normal
  return <>{children}</>;
}
