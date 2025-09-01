'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HashRouteHandler() {
  const router = useRouter();

  useEffect(() => {
    // Função para lidar com mudanças de hash
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        // Qualquer rota com # redireciona para a raiz (/)
        router.push('/');
      }
    };

    // Verificar hash inicial
    if (window.location.hash && window.location.hash.length > 1) {
      router.push('/');
    }

    // Escutar mudanças de hash
    window.addEventListener('hashchange', handleHashChange);

    // Cleanup
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [router]);

  return null; // Este componente não renderiza nada
}
