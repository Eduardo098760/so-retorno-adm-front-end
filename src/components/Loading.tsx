'use client';

import { FaTruck, FaSpinner } from 'react-icons/fa';

interface LoadingProps {
  /**
   * Tipo de loading
   * - 'spinner': Spinner circular simples
   * - 'page': Loading de página inteira
   * - 'inline': Loading inline pequeno
   * - 'card': Loading para cards
   * - 'button': Loading para botões
   * - 'overlay': Loading com overlay semi-transparente
   */
  type?: 'spinner' | 'page' | 'inline' | 'card' | 'button' | 'overlay';
  
  /**
   * Tamanho do loading
   * - 'sm': Pequeno (16px)
   * - 'md': Médio (32px) 
   * - 'lg': Grande (48px)
   * - 'xl': Extra grande (64px)
   */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /**
   * Mensagem personalizada
   */
  message?: string;
  
  /**
   * Cor do spinner
   */
  color?: 'blue' | 'white' | 'gray' | 'green' | 'red';
  
  /**
   * Se deve mostrar ícone temático (caminhão)
   */
  showIcon?: boolean;
  
  /**
   * Classes CSS adicionais
   */
  className?: string;
}

export default function Loading({ 
  type = 'spinner',
  size = 'md',
  message,
  color = 'blue',
  showIcon = false,
  className = ''
}: LoadingProps) {
  
  // Configurações de tamanho
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  // Configurações de cor
  const colorClasses = {
    blue: 'border-blue-500',
    white: 'border-white',
    gray: 'border-gray-500',
    green: 'border-green-500',
    red: 'border-red-500'
  };

  // Spinner básico
  const Spinner = ({ extraClasses = '' }: { extraClasses?: string }) => (
    <div className={`
      animate-spin rounded-full border-2 border-t-transparent
      ${sizeClasses[size]} 
      ${colorClasses[color]}
      ${extraClasses}
    `} />
  );

  // Ícone temático
  const ThemeIcon = () => {
    if (!showIcon) return null;
    
    return (
      <div className="mb-4">
        <FaTruck className={`mx-auto text-blue-500 ${
          size === 'sm' ? 'text-2xl' :
          size === 'md' ? 'text-3xl' :
          size === 'lg' ? 'text-4xl' :
          'text-5xl'
        }`} />
      </div>
    );
  };

  // Renderização baseada no tipo
  switch (type) {
    case 'page':
      return (
        <div className={`flex flex-col items-center justify-center min-h-screen ${className}`}>
          <ThemeIcon />
          <Spinner />
          {message && (
            <p className="mt-4 text-gray-600 text-center">
              {message}
            </p>
          )}
        </div>
      );

    case 'inline':
      return (
        <div className={`flex items-center gap-2 ${className}`}>
          <Spinner />
          {message && (
            <span className="text-gray-600 text-sm">
              {message}
            </span>
          )}
        </div>
      );

    case 'card':
      return (
        <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
          <ThemeIcon />
          <Spinner />
          {message && (
            <p className="mt-3 text-gray-600 text-center text-sm">
              {message}
            </p>
          )}
        </div>
      );

    case 'button':
      return (
        <div className={`flex items-center gap-2 ${className}`}>
          <Spinner extraClasses="w-4 h-4" />
          {message && (
            <span className="text-sm">
              {message}
            </span>
          )}
        </div>
      );

    case 'overlay':
      return (
        <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ${className}`}>
          <div className="bg-white rounded-lg p-8 max-w-sm mx-4">
            <div className="flex flex-col items-center">
              <ThemeIcon />
              <Spinner />
              {message && (
                <p className="mt-4 text-gray-600 text-center">
                  {message}
                </p>
              )}
            </div>
          </div>
        </div>
      );

    case 'spinner':
    default:
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <Spinner />
        </div>
      );
  }
}

// Componentes pré-configurados para casos comuns
export const PageLoading = ({ message }: { message?: string }) => (
  <Loading type="page" size="xl" message={message} showIcon />
);

export const CardLoading = ({ message }: { message?: string }) => (
  <Loading type="card" size="lg" message={message} />
);

export const InlineLoading = ({ message }: { message?: string }) => (
  <Loading type="inline" size="sm" message={message} />
);

export const ButtonLoading = ({ message }: { message?: string }) => (
  <Loading type="button" size="sm" message={message} color="white" />
);

export const OverlayLoading = ({ message }: { message?: string }) => (
  <Loading type="overlay" size="xl" message={message} showIcon />
);

// Loading específico para o marketplace de retornos
export const RetornosLoading = ({ message }: { message?: string }) => (
  <Loading type="page" size="xl" message={message} showIcon />
);

export const ReservasLoading = ({ message }: { message?: string }) => (
  <Loading type="page" size="xl" message={message} showIcon />
);
