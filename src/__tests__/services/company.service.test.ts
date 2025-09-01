import { companyService, Company } from '@/services/backend';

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

describe('CompanyService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockCompany: Company = {
    id: '1',
    name: 'Empresa Teste',
    email: 'teste@empresa.com',
    phone: '(11) 99999-9999',
    address: 'Rua Teste, 123',
    city: 'São Paulo',
    state: 'SP',
    status: 'active',
    driversCount: 5,
    ridesCount: 100,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  };

  describe('getAll', () => {
    it('deve listar todas as empresas', async () => {
      // Arrange
      const mockCompanies = [mockCompany];
      mockedApi.get.mockResolvedValue({ data: mockCompanies });

      // Act
      const result = await companyService.getAll();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/companies');
      expect(result).toEqual(mockCompanies);
    });

    it('deve lidar com erro na listagem', async () => {
      // Arrange
      mockedApi.get.mockRejectedValue(new Error('Network error'));

      // Act & Assert
      await expect(companyService.getAll()).rejects.toThrow('Network error');
    });
  });

  describe('getById', () => {
    it('deve buscar empresa por ID', async () => {
      // Arrange
      mockedApi.get.mockResolvedValue({ data: mockCompany });

      // Act
      const result = await companyService.getById('1');

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/companies/1');
      expect(result).toEqual(mockCompany);
    });

    it('deve lidar com empresa não encontrada', async () => {
      // Arrange
      mockedApi.get.mockRejectedValue(new Error('Company not found'));

      // Act & Assert
      await expect(companyService.getById('999')).rejects.toThrow('Company not found');
    });
  });

  describe('create', () => {
    it('deve criar nova empresa', async () => {
      // Arrange
      const newCompanyData = {
        name: 'Nova Empresa',
        email: 'nova@empresa.com',
        phone: '(11) 88888-8888',
        address: 'Rua Nova, 456',
        city: 'Rio de Janeiro',
        state: 'RJ',
        status: 'active' as const
      };
      
      const createdCompany = { ...mockCompany, ...newCompanyData, id: '2' };
      mockedApi.post.mockResolvedValue({ data: createdCompany });

      // Act
      const result = await companyService.create(newCompanyData);

      // Assert
      expect(mockedApi.post).toHaveBeenCalledWith('/companies', newCompanyData);
      expect(result).toEqual(createdCompany);
    });

    it('deve validar dados obrigatórios na criação', async () => {
      // Arrange
      const invalidData = {
        name: '',
        email: 'invalid-email',
        phone: '',
        address: '',
        city: '',
        state: '',
        status: 'active' as const
      };
      
      mockedApi.post.mockRejectedValue(new Error('Validation error'));

      // Act & Assert
      await expect(companyService.create(invalidData)).rejects.toThrow('Validation error');
    });
  });

  describe('update', () => {
    it('deve atualizar empresa existente', async () => {
      // Arrange
      const updateData = { name: 'Empresa Atualizada', status: 'inactive' as const };
      const updatedCompany = { ...mockCompany, ...updateData };
      mockedApi.put.mockResolvedValue({ data: updatedCompany });

      // Act
      const result = await companyService.update('1', updateData);

      // Assert
      expect(mockedApi.put).toHaveBeenCalledWith('/companies/1', updateData);
      expect(result).toEqual(updatedCompany);
    });

    it('deve lidar com erro na atualização', async () => {
      // Arrange
      mockedApi.put.mockRejectedValue(new Error('Update failed'));

      // Act & Assert
      await expect(companyService.update('1', { name: 'Test' })).rejects.toThrow('Update failed');
    });
  });

  describe('delete', () => {
    it('deve deletar empresa', async () => {
      // Arrange
      mockedApi.delete.mockResolvedValue({});

      // Act
      await companyService.delete('1');

      // Assert
      expect(mockedApi.delete).toHaveBeenCalledWith('/companies/1');
    });

    it('deve lidar com erro na deleção', async () => {
      // Arrange
      mockedApi.delete.mockRejectedValue(new Error('Delete failed'));

      // Act & Assert
      await expect(companyService.delete('1')).rejects.toThrow('Delete failed');
    });
  });

  describe('getStats', () => {
    it('deve buscar estatísticas das empresas', async () => {
      // Arrange
      const mockStats = {
        total: 10,
        active: 8,
        inactive: 2,
        totalDrivers: 50,
        totalRides: 1000
      };
      mockedApi.get.mockResolvedValue({ data: mockStats });

      // Act
      const result = await companyService.getStats();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/companies/stats');
      expect(result).toEqual(mockStats);
    });
  });
});
