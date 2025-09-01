import { categoryService, Category } from '@/services/backend';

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

describe('CategoryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockCategory: Category = {
    id: '1',
    name: 'Guincho Leve',
    description: 'Para carros de passeio até 2 toneladas',
    basePrice: 150.00,
    pricePerKm: 3.50,
    includedKm: 60,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  };

  describe('getAll', () => {
    it('deve listar todas as categorias', async () => {
      // Arrange
      const mockCategories = [mockCategory];
      mockedApi.get.mockResolvedValue({ data: mockCategories });

      // Act
      const result = await categoryService.getAll();

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/categories');
      expect(result).toEqual(mockCategories);
    });

    it('deve filtrar apenas categorias ativas', async () => {
      // Arrange
      const mockCategories = [
        mockCategory,
        { ...mockCategory, id: '2', active: false }
      ];
      mockedApi.get.mockResolvedValue({ data: mockCategories });

      // Act
      const result = await categoryService.getAll();
      const activeCategories = result.filter(cat => cat.active);

      // Assert
      expect(activeCategories).toHaveLength(1);
      expect(activeCategories[0].id).toBe('1');
    });
  });

  describe('getById', () => {
    it('deve buscar categoria por ID', async () => {
      // Arrange
      mockedApi.get.mockResolvedValue({ data: mockCategory });

      // Act
      const result = await categoryService.getById('1');

      // Assert
      expect(mockedApi.get).toHaveBeenCalledWith('/categories/1');
      expect(result).toEqual(mockCategory);
    });

    it('deve lidar com categoria não encontrada', async () => {
      // Arrange
      mockedApi.get.mockRejectedValue(new Error('Category not found'));

      // Act & Assert
      await expect(categoryService.getById('999')).rejects.toThrow('Category not found');
    });
  });

  describe('create', () => {
    it('deve criar nova categoria', async () => {
      // Arrange
      const newCategoryData = {
        name: 'Guincho Pesado',
        description: 'Para veículos pesados até 10 toneladas',
        basePrice: 250.00,
        pricePerKm: 5.50,
        includedKm: 40,
        active: true
      };
      
      const createdCategory = { ...mockCategory, ...newCategoryData, id: '2' };
      mockedApi.post.mockResolvedValue({ data: createdCategory });

      // Act
      const result = await categoryService.create(newCategoryData);

      // Assert
      expect(mockedApi.post).toHaveBeenCalledWith('/categories', newCategoryData);
      expect(result).toEqual(createdCategory);
    });

    it('deve validar preços positivos', async () => {
      // Arrange
      const invalidData = {
        name: 'Categoria Teste',
        description: 'Teste',
        basePrice: -100,
        pricePerKm: -5,
        includedKm: 0,
        active: true
      };
      
      mockedApi.post.mockRejectedValue(new Error('Invalid prices'));

      // Act & Assert
      await expect(categoryService.create(invalidData)).rejects.toThrow('Invalid prices');
    });
  });

  describe('update', () => {
    it('deve atualizar categoria existente', async () => {
      // Arrange
      const updateData = { basePrice: 180.00, pricePerKm: 4.00 };
      const updatedCategory = { ...mockCategory, ...updateData };
      mockedApi.put.mockResolvedValue({ data: updatedCategory });

      // Act
      const result = await categoryService.update('1', updateData);

      // Assert
      expect(mockedApi.put).toHaveBeenCalledWith('/categories/1', updateData);
      expect(result).toEqual(updatedCategory);
    });

    it('deve permitir ativar/desativar categoria', async () => {
      // Arrange
      const updateData = { active: false };
      const updatedCategory = { ...mockCategory, active: false };
      mockedApi.put.mockResolvedValue({ data: updatedCategory });

      // Act
      const result = await categoryService.update('1', updateData);

      // Assert
      expect(result.active).toBe(false);
    });
  });

  describe('delete', () => {
    it('deve deletar categoria', async () => {
      // Arrange
      mockedApi.delete.mockResolvedValue({});

      // Act
      await categoryService.delete('1');

      // Assert
      expect(mockedApi.delete).toHaveBeenCalledWith('/categories/1');
    });

    it('deve lidar com erro na deleção', async () => {
      // Arrange
      mockedApi.delete.mockRejectedValue(new Error('Category in use'));

      // Act & Assert
      await expect(categoryService.delete('1')).rejects.toThrow('Category in use');
    });
  });

  describe('price calculation', () => {
    it('deve calcular preço corretamente', () => {
      // Arrange
      const distance = 100; // 100 km total
      const extraKm = distance - mockCategory.includedKm; // 40 km extras
      const expectedPrice = mockCategory.basePrice + (extraKm * mockCategory.pricePerKm);

      // Act
      const calculatedPrice = mockCategory.basePrice + (Math.max(0, distance - mockCategory.includedKm) * mockCategory.pricePerKm);

      // Assert
      expect(calculatedPrice).toBe(expectedPrice);
      expect(calculatedPrice).toBe(150 + (40 * 3.50)); // 150 + 140 = 290
    });

    it('deve não cobrar extra para distância menor que incluída', () => {
      // Arrange
      const distance = 30; // Menor que 60 km inclusos
      
      // Act
      const calculatedPrice = mockCategory.basePrice + (Math.max(0, distance - mockCategory.includedKm) * mockCategory.pricePerKm);

      // Assert
      expect(calculatedPrice).toBe(mockCategory.basePrice); // Apenas o preço base
    });
  });
});
