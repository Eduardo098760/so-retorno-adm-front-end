import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Verificar se é uma página protegida
  const protectedPaths = ['/', '/drivers', '/clients', '/rides', '/payouts', '/reports'];
  const isProtectedPath = protectedPaths.some(path => 
    request.nextUrl.pathname === path || request.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedPath) {
    // Verificar se tem token no header (para requests da API)
    const token = request.headers.get('authorization');
    
    // Se não tem token, redirecionar para login
    if (!token && request.nextUrl.pathname !== '/login') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
