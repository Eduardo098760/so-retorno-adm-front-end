'use client';

import { useState } from 'react';
import { useAuth } from '../../hooks/auth';
import Link from 'next/link';
import { ButtonLoading } from '../../components/Loading';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showDemo, setShowDemo] = useState(false);
  
  const { login, isLoading } = useAuth();

  // Usuários de demonstração multi-tenant
  const testUsers = [
    {
      email: 'superadmin@guincho.com',
      password: 'Super123!',
      role: 'SUPER_ADMIN',
      description: 'Acesso total - Gerencia todas as empresas',
      color: 'purple'
    },
    {
      email: 'admin1@guincho.com',
      password: 'Admin123!',
      role: 'ADMIN_EMPRESA',
      description: 'Admin da Empresa 1 - Guincho Express SP',
      color: 'blue'
    },
    {
      email: 'admin2@guincho.com',
      password: 'Admin123!',
      role: 'ADMIN_EMPRESA',
      description: 'Admin da Empresa 2 - Reboque Rio',
      color: 'blue'
    },
    {
      email: 'usuario@guincho.com',
      password: 'User123!',
      role: 'USUARIO_COMUM',
      description: 'Usuário comum da empresa',
      color: 'green'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    try {
      await login(email, password);
    } catch (error: any) {
      setError(error.message || 'Erro ao fazer login');
    }
  };

  const fillDemoCredentials = (userEmail: string, userPassword: string) => {
    setEmail(userEmail);
    setPassword(userPassword);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">🚛</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              So-Retorno
            </h1>
            <p className="text-gray-600">
              Sistema Multi-Tenant de Gestão
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
            >
              {isLoading ? <ButtonLoading /> : 'Entrar'}
            </button>
          </form>

          {/* Demo Users Toggle */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowDemo(!showDemo)}
              className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center transition-colors"
            >
              <span className="mr-2">{showDemo ? '🔼' : '🔽'}</span>
              {showDemo ? 'Ocultar' : 'Mostrar'} Usuários de Demonstração
            </button>

            {showDemo && (
              <div className="mt-4 space-y-3">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 text-center">
                  Clique para usar credenciais de teste:
                </h3>
                {testUsers.map((user, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-md p-3 cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200"
                    onClick={() => fillDemoCredentials(user.email, user.password)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">
                          {user.email}
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          {user.description}
                        </div>
                      </div>
                      <div className="ml-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          user.color === 'purple' 
                            ? 'bg-purple-100 text-purple-800'
                            : user.color === 'blue'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {user.role === 'SUPER_ADMIN' ? '👑 Super Admin' 
                            : user.role === 'ADMIN_EMPRESA' ? '🏢 Admin'
                            : '👤 Usuário'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <Link href="/" className="text-blue-600 hover:text-blue-800 transition-colors">
              ← Voltar ao início
            </Link>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">🔐</span>
            Sistema Multi-Tenant
          </h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start">
              <span className="font-medium text-purple-600 mr-2 flex items-center">
                <span className="mr-1">👑</span>
                Super Admin:
              </span>
              <span>Acesso total, gerencia todas as empresas e usuários</span>
            </div>
            <div className="flex items-start">
              <span className="font-medium text-blue-600 mr-2 flex items-center">
                <span className="mr-1">🏢</span>
                Admin Empresa:
              </span>
              <span>Gerencia apenas sua empresa e usuários associados</span>
            </div>
            <div className="flex items-start">
              <span className="font-medium text-green-600 mr-2 flex items-center">
                <span className="mr-1">👤</span>
                Usuário Comum:
              </span>
              <span>Acesso limitado às funcionalidades básicas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
