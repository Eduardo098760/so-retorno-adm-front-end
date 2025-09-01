import { clientService, Client } from '@/services/backend';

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

describe('ClientService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockClient: Client = {
    id: '1',
    name: 'Carlos Oliveira',
    email: 'carlos@email.com',
    phone: '(11) 99999-9999',
    document: '123.456.789-00',
    address: 'Rua das Flores, 123',
    city: 'São Paulo',
    state: 'SP',
    totalRides: 25,
    createdAt: '2024-01-01T00:00:00Z'
  };

  describe('getAll', () => {
    it('deve listar todos os clientes', async () => {
      // Arrange
      const mockClients = [mockClient];
      mockedApi.get.mockResolvedValue({ data: mockClients });

      // Act
      const result = await clientService.getAll();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/clients');
      expect(result).toEqual(mockClients);
    });

    it('deve filtrar clientes com muitas corridas', async () => {
      // Arrange
      const mockClients = [
        mockClient,
        { ...mockClient, id: '2', totalRides: 5 }
      ];
      mockedApi.get.mockResolvedValue({ data: mockClients });

      // Act
      const result = await clientService.getAll();
      const frequentClients = result.filter(client => client.totalRides >= 20);

      // Assert
      expect(frequentClients).toHaveLength(1);
      expect(frequentClients[0].id).toBe('1');
    });
  });

  describe('getById', () => {
    it('deve buscar cliente por ID', async () => {
      // Arrange
      mockedApi.get.mockResolvedValue({ data: mockClient });

      // Act
      const result = await clientService.getById('1');

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/clients/1');
      expect(result).toEqual(mockClient);
    });

    it('deve lidar com cliente não encontrado', async () => {
      // Arrange
      mockedApi.get.mockRejectedValue(new Error('Client not found'));

      // Act & Assert
      await expect(clientService.getById('999')).rejects.toThrow('Client not found');
    });
  });

  describe('create', () => {
    it('deve criar novo cliente', async () => {
      // Arrange
      const newClientData = {
        name: 'Ana Costa',
        email: 'ana@email.com',
        phone: '(11) 88888-8888',
        document: '987.654.321-00',
        address: 'Av. Brasil, 456',
        city: 'Rio de Janeiro',
        state: 'RJ'
      };
      
      const createdClient = { 
        ...mockClient, 
        ...newClientData, 
        id: '2',
        totalRides: 0 
      };
      mockedApi.post.mockResolvedValue({ data: createdClient });

      // Act
      const result = await clientService.create(newClientData);

      // Assert
      expect(mockedApi.post).toHaveBeenCalledWith('/clients', newClientData);
      expect(result).toEqual(createdClient);
    });

    it('deve validar email único', async () => {
      // Arrange
      const duplicateData = {
        name: 'Teste',
        email: 'carlos@email.com', // Email já existe
        phone: '(11) 77777-7777',
        document: '111.222.333-44',
        address: 'Rua Teste, 789',
        city: 'São Paulo',
        state: 'SP'
      };
      
      mockedApi.post.mockRejectedValue(new Error('Email already exists'));

      // Act & Assert
      await expect(clientService.create(duplicateData)).rejects.toThrow('Email already exists');
    });

    it('deve validar dados obrigatórios', async () => {
      // Arrange
      const invalidData = {
        name: '',
        email: 'invalid-email',
        phone: '',
        document: '',
        address: '',
        city: '',
        state: ''
      };
      
      mockedApi.post.mockRejectedValue(new Error('Validation error'));

      // Act & Assert
      await expect(clientService.create(invalidData)).rejects.toThrow('Validation error');
    });
  });

  describe('update', () => {
    it('deve atualizar cliente existente', async () => {
      // Arrange
      const updateData = { phone: '(11) 77777-7777', address: 'Nova Rua, 999' };
      const updatedClient = { ...mockClient, ...updateData };
      mockedApi.put.mockResolvedValue({ data: updatedClient });

      // Act
      const result = await clientService.update('1', updateData);

      // Assert
      expect(mockedApi.put).toHaveBeenCalledWith('/clients/1', updateData);
      expect(result).toEqual(updatedClient);
    });

    it('deve atualizar documento do cliente', async () => {
      // Arrange
      const updateData = { document: '999.888.777-66' };
      const updatedClient = { ...mockClient, document: '999.888.777-66' };
      mockedApi.put.mockResolvedValue({ data: updatedClient });

      // Act
      const result = await clientService.update('1', updateData);

      // Assert
      expect(result.document).toBe('999.888.777-66');
    });

    it('deve incrementar total de corridas', async () => {
      // Arrange
      const updateData = { totalRides: 30 };
      const updatedClient = { ...mockClient, totalRides: 30 };
      mockedApi.put.mockResolvedValue({ data: updatedClient });

      // Act
      const result = await clientService.update('1', updateData);

      // Assert
      expect(result.totalRides).toBe(30);
    });
  });

  describe('delete', () => {
    it('deve deletar cliente', async () => {
      // Arrange
      mockedApi.delete.mockResolvedValue({});

      // Act
      await clientService.delete('1');

      // Assert
      expect(mockedApi.delete).toHaveBeenCalledWith('/clients/1');
    });

    it('deve impedir deleção de cliente com corridas', async () => {
      // Arrange
      mockedApi.delete.mockRejectedValue(new Error('Client has rides'));

      // Act & Assert
      await expect(clientService.delete('1')).rejects.toThrow('Client has rides');
    });
  });

  describe('getStats', () => {
    it('deve buscar estatísticas dos clientes', async () => {
      // Arrange
      const mockStats = {
        total: 100,
        newThisMonth: 15,
        totalRides: 500,
        topClients: [mockClient]
      };
      mockedApi.get.mockResolvedValue({ data: mockStats });

      // Act
      const result = await clientService.getStats();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/clients/stats');
      expect(result).toEqual(mockStats);
    });
  });

  describe('search functionality', () => {
    it('deve buscar clientes por nome', async () => {
      // Arrange
      const searchTerm = 'Carlos';
      const mockClients = [mockClient];
      mockedApi.get.mockResolvedValue({ data: mockClients });

      // Act
      const result = await clientService.getAll();
      const filteredClients = result.filter(client => 
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Assert
      expect(filteredClients).toHaveLength(1);
      expect(filteredClients[0].name).toContain('Carlos');
    });

    it('deve buscar clientes por email', async () => {
      // Arrange
      const searchTerm = 'carlos@email.com';
      const mockClients = [mockClient];
      mockedApi.get.mockResolvedValue({ data: mockClients });

      // Act
      const result = await clientService.getAll();
      const filteredClients = result.filter(client => 
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Assert
      expect(filteredClients).toHaveLength(1);
      expect(filteredClients[0].email).toBe(searchTerm);
    });

    it('deve buscar clientes por cidade', async () => {
      // Arrange
      const searchTerm = 'São Paulo';
      const mockClients = [mockClient];
      mockedApi.get.mockResolvedValue({ data: mockClients });

      // Act
      const result = await clientService.getAll();
      const filteredClients = result.filter(client => 
        client.city.toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Assert
      expect(filteredClients).toHaveLength(1);
      expect(filteredClients[0].city).toBe(searchTerm);
    });
  });
});
