import { useState, useEffect } from 'react';
import { FaWifi, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import api from '@/services/api';

type ConnectionStatus = 'connected' | 'disconnected' | 'checking';

interface ConnectionStatusProps {
  className?: string;
}

export default function ConnectionStatus({ className = '' }: ConnectionStatusProps) {
  const [status, setStatus] = useState<ConnectionStatus>('checking');
  const [lastCheck, setLastCheck] = useState<Date>(new Date());

  useEffect(() => {
    checkConnection();
    
    // Verificar conexão a cada 30 segundos
    const interval = setInterval(checkConnection, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const checkConnection = async () => {
    try {
      setStatus('checking');
      // Fazer uma requisição simples para testar a conexão
      await api.get('/health').catch(() => {
        // Se não existe endpoint /health, tentar outro endpoint
        throw new Error('Backend não disponível');
      });
      setStatus('connected');
    } catch (error) {
      console.error('Erro de conexão:', error);
      setStatus('disconnected');
    }
    setLastCheck(new Date());
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connected':
        return <FaCheckCircle className="text-green-500" />;
      case 'disconnected':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'checking':
        return <FaWifi className="text-yellow-500 animate-pulse" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected':
        return 'Conectado';
      case 'disconnected':
        return 'Desconectado';
      case 'checking':
        return 'Verificando...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'disconnected':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'checking':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    }
  };

  if (status === 'connected') {
    return null; // Não mostrar nada quando conectado
  }

  return (
    <div className={`fixed top-4 right-4 z-50 ${className}`}>
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium ${getStatusColor()}`}>
        {getStatusIcon()}
        <span>{getStatusText()}</span>
        {status === 'disconnected' && (
          <button
            onClick={checkConnection}
            className="ml-2 text-xs underline hover:no-underline"
          >
            Tentar novamente
          </button>
        )}
      </div>
      {status === 'disconnected' && (
        <div className="mt-2 text-xs text-gray-500">
          Última verificação: {lastCheck.toLocaleTimeString('pt-BR')}
        </div>
      )}
    </div>
  );
}

// Componente para exibir quando há erro de conexão
interface ConnectionErrorProps {
  error: string;
  onRetry: () => void;
  className?: string;
}

export function ConnectionError({ error, onRetry, className = '' }: ConnectionErrorProps) {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <FaExclamationTriangle className="h-5 w-5 text-red-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-red-800">
            Erro de Conexão
          </h3>
          <p className="mt-2 text-sm text-red-700">
            {error}
          </p>
          <div className="mt-3">
            <button 
              onClick={onRetry}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente de loading
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

export function LoadingSpinner({ size = 'md', className = '', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className={`animate-spin rounded-full border-b-2 border-blue-600 ${sizeClasses[size]}`}></div>
      {text && (
        <p className="mt-2 text-sm text-gray-600">{text}</p>
      )}
    </div>
  );
}
