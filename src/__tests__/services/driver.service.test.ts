import { driverService, Driver } from '@/services/backend';

// Mock do módulo api
jest.mock('@/services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  }
}));

import api from '@/services/api';
const mockedApi = api as jest.Mocked<typeof api>;

describe('DriverService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockDriver: Driver = {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '(11) 99999-9999',
    license: '12345678901',
    licenseCategory: 'B',
    companyId: 'company-1',
    status: 'active',
    rating: 4.8,
    totalRides: 150,
    createdAt: '2024-01-01T00:00:00Z'
  };

  describe('getAll', () => {
    it('deve listar todos os motoristas', async () => {
      // Arrange
      const mockDrivers = [mockDriver];
      mockedApi.get.mockResolvedValue({ data: mockDrivers });

      // Act
      const result = await driverService.getAll();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/drivers');
      expect(result).toEqual(mockDrivers);
    });

    it('deve filtrar motoristas por empresa', async () => {
      // Arrange
      const mockDrivers = [
        mockDriver,
        { ...mockDriver, id: '2', companyId: 'company-2' }
      ];
      mockedApi.get.mockResolvedValue({ data: mockDrivers });

      // Act
      const result = await driverService.getAll();
      const companyDrivers = result.filter(driver => driver.companyId === 'company-1');

      // Assert
      expect(companyDrivers).toHaveLength(1);
      expect(companyDrivers[0].id).toBe('1');
    });
  });

  describe('getById', () => {
    it('deve buscar motorista por ID', async () => {
      // Arrange
      mockedApi.get.mockResolvedValue({ data: mockDriver });

      // Act
      const result = await driverService.getById('1');

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/drivers/1');
      expect(result).toEqual(mockDriver);
    });
  });

  describe('create', () => {
    it('deve criar novo motorista', async () => {
      // Arrange
      const newDriverData = {
        name: 'Maria Santos',
        email: 'maria@email.com',
        phone: '(11) 88888-8888',
        license: '98765432109',
        licenseCategory: 'C',
        companyId: 'company-1',
        status: 'active' as const
      };
      
      const createdDriver = { 
        ...mockDriver, 
        ...newDriverData, 
        id: '2',
        rating: 0,
        totalRides: 0 
      };
      mockedApi.post.mockResolvedValue({ data: createdDriver });

      // Act
      const result = await driverService.create(newDriverData);

      // Assert
      expect(mockedApi.post).toHaveBeenCalledWith('/drivers', newDriverData);
      expect(result).toEqual(createdDriver);
    });

    it('deve validar CNH única', async () => {
      // Arrange
      const duplicateData = {
        name: 'Teste',
        email: 'teste@email.com',
        phone: '(11) 77777-7777',
        license: '12345678901', // CNH já existe
        licenseCategory: 'B',
        companyId: 'company-1',
        status: 'active' as const
      };
      
      mockedApi.post.mockRejectedValue(new Error('License already exists'));

      // Act & Assert
      await expect(driverService.create(duplicateData)).rejects.toThrow('License already exists');
    });
  });

  describe('update', () => {
    it('deve atualizar motorista', async () => {
      // Arrange
      const updateData = { phone: '(11) 77777-7777', status: 'inactive' as const };
      const updatedDriver = { ...mockDriver, ...updateData };
      mockedApi.put.mockResolvedValue({ data: updatedDriver });

      // Act
      const result = await driverService.update('1', updateData);

      // Assert
      expect(mockedApi.put).toHaveBeenCalledWith('/drivers/1', updateData);
      expect(result).toEqual(updatedDriver);
    });

    it('deve atualizar rating e total de corridas', async () => {
      // Arrange
      const updateData = { rating: 4.9, totalRides: 200 };
      const updatedDriver = { ...mockDriver, ...updateData };
      mockedApi.put.mockResolvedValue({ data: updatedDriver });

      // Act
      const result = await driverService.update('1', updateData);

      // Assert
      expect(result.rating).toBe(4.9);
      expect(result.totalRides).toBe(200);
    });
  });

  describe('delete', () => {
    it('deve deletar motorista', async () => {
      // Arrange
      mockedApi.delete.mockResolvedValue({});

      // Act
      await driverService.delete('1');

      // Assert
      expect(mockedApi.delete).toHaveBeenCalledWith('/drivers/1');
    });

    it('deve impedir deleção de motorista com corridas ativas', async () => {
      // Arrange
      mockedApi.delete.mockRejectedValue(new Error('Driver has active rides'));

      // Act & Assert
      await expect(driverService.delete('1')).rejects.toThrow('Driver has active rides');
    });
  });

  describe('getStats', () => {
    it('deve buscar estatísticas dos motoristas', async () => {
      // Arrange
      const mockStats = {
        total: 50,
        active: 45,
        averageRating: 4.6,
        topPerformers: [mockDriver]
      };
      mockedApi.get.mockResolvedValue({ data: mockStats });

      // Act
      const result = await driverService.getStats();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/drivers/stats');
      expect(result).toEqual(mockStats);
    });
  });

  describe('status management', () => {
    it('deve ativar motorista suspenso', async () => {
      // Arrange
      const suspendedDriver = { ...mockDriver, status: 'suspended' as const };
      const updateData = { status: 'active' as const };
      const activatedDriver = { ...suspendedDriver, status: 'active' as const };
      
      mockedApi.put.mockResolvedValue({ data: activatedDriver });

      // Act
      const result = await driverService.update('1', updateData);

      // Assert
      expect(result.status).toBe('active');
    });

    it('deve suspender motorista ativo', async () => {
      // Arrange
      const updateData = { status: 'suspended' as const };
      const suspendedDriver = { ...mockDriver, status: 'suspended' as const };
      
      mockedApi.put.mockResolvedValue({ data: suspendedDriver });

      // Act
      const result = await driverService.update('1', updateData);

      // Assert
      expect(result.status).toBe('suspended');
    });
  });
});
