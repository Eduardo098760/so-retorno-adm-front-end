'use client';

export default function LoginTest() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Login Test</h1>
          <p>Se você vê esta página, o roteamento está funcionando!</p>
          <div className="mt-4 space-y-2">
            <div className="text-sm">
              <strong>SuperAdmin:</strong> superadmin@soretorno.com / super123
            </div>
            <div className="text-sm">
              <strong>Empresa SP:</strong> admin@empresa1.com / admin123
            </div>
            <div className="text-sm">
              <strong>Empresa RJ:</strong> admin@empresa2.com / admin123
            </div>
          </div>
          <div className="mt-6">
            <a 
              href="/login-real" 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Ir para Login Real
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
