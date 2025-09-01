const config = {
  backend: {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002',
    timeout: 10000,
  },
  app: {
    name: 'Admin Dashboard - SoRetorno',
    version: '1.0.0',
  }
};

export default config;
