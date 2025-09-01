'use client';

import type { Metadata } from "next";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { AuthProvider } from '../hooks/auth';
import { AppProvider } from '../contexts/AppContext';
import AppLayout from '../components/AppLayout';
import HashRouteHandler from '../components/HashRouteHandler';
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000, // 5 minutos
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <html lang="pt-BR">
      <head>
        <title>Admin Dashboard</title>
        <meta name="description" content="Dashboard administrativo para gerenciar corridas, motoristas e clientes" />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AppProvider>
              <HashRouteHandler />
              <AppLayout>
                {children}
              </AppLayout>
            </AppProvider>
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
