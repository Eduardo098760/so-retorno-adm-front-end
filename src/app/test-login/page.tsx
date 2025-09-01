export default function SimpleLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Login Simples
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Teste de página funcionando
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="password"
              placeholder="Senha"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
