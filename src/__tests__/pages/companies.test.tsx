import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CompaniesPage from '@/app/companies/page';

// Mock do contexto
const mockCompaniesContext = {
  companies: [
    {
      id: '1',
      name: 'Empresa Teste',
      email: 'teste@empresa.com',
      phone: '(11) 99999-9999',
      address: 'Rua Teste, 123',
      city: 'São Paulo',
      state: 'SP',
      status: 'active' as const,
      driversCount: 5,
      ridesCount: 100,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ],
  loading: false,
  error: null,
  isOnline: true
};

jest.mock('@/contexts/AppContext', () => ({
  useCompanies: jest.fn(() => mockCompaniesContext)
}));

// Mock do serviço
jest.mock('@/services/backend', () => ({
  companyService: {
    getAll: jest.fn().mockResolvedValue([]),
    create: jest.fn().mockResolvedValue({
      id: '2',
      name: 'Nova Empresa',
      email: 'nova@empresa.com',
      phone: '(11) 88888-8888',
      address: 'Rua Nova, 456',
      city: 'Rio de Janeiro',
      state: 'RJ',
      status: 'active',
      driversCount: 0,
      ridesCount: 0,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }),
    update: jest.fn(),
    delete: jest.fn()
  }
}));

describe('CompaniesPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve renderizar lista de empresas', async () => {
    // Act
    render(<CompaniesPage />);

    // Assert
    expect(screen.getByText('Gestão de Empresas')).toBeInTheDocument();
    expect(screen.getByText('Empresas Cadastradas (1)')).toBeInTheDocument();
    expect(screen.getByText('Empresa Teste')).toBeInTheDocument();
    expect(screen.getByText('teste@empresa.com')).toBeInTheDocument();
  });

  it('deve mostrar botão Nova Empresa', () => {
    // Act
    render(<CompaniesPage />);

    // Assert
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    expect(novaEmpresaButton).toBeInTheDocument();
  });

  it('deve abrir modal ao clicar em Nova Empresa', async () => {
    // Act
    render(<CompaniesPage />);
    
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    fireEvent.click(novaEmpresaButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByText('Cadastrar Nova Empresa')).toBeInTheDocument();
      expect(screen.getByLabelText(/nome da empresa/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    });
  });

  it('deve permitir pesquisar empresas', async () => {
    // Act
    render(<CompaniesPage />);
    
    const searchInput = screen.getByPlaceholderText(/pesquisar por nome/i);
    fireEvent.change(searchInput, { target: { value: 'Teste' } });

    // Assert
    expect(searchInput).toHaveValue('Teste');
    expect(screen.getByText('Empresa Teste')).toBeInTheDocument();
  });

  it('deve filtrar empresas por pesquisa', async () => {
    // Arrange
    const { useCompanies } = require('@/contexts/AppContext');
    useCompanies.mockReturnValue({
      ...mockCompaniesContext,
      companies: [
        ...mockCompaniesContext.companies,
        {
          id: '2',
          name: 'Outra Empresa',
          email: 'outra@empresa.com',
          phone: '(11) 77777-7777',
          address: 'Rua Outra, 789',
          city: 'Campinas',
          state: 'SP',
          status: 'active',
          driversCount: 3,
          ridesCount: 50,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z'
        }
      ]
    });

    // Act
    render(<CompaniesPage />);
    
    const searchInput = screen.getByPlaceholderText(/pesquisar por nome/i);
    fireEvent.change(searchInput, { target: { value: 'Teste' } });

    // Assert
    expect(screen.getByText('Empresa Teste')).toBeInTheDocument();
    expect(screen.queryByText('Outra Empresa')).not.toBeInTheDocument();
  });

  it('deve submitir formulário de nova empresa', async () => {
    // Arrange
    const { companyService } = require('@/services/backend');

    // Act
    render(<CompaniesPage />);
    
    // Abrir modal
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    fireEvent.click(novaEmpresaButton);

    await waitFor(() => {
      expect(screen.getByText('Cadastrar Nova Empresa')).toBeInTheDocument();
    });

    // Preencher formulário
    fireEvent.change(screen.getByLabelText(/nome da empresa/i), {
      target: { value: 'Nova Empresa Teste' }
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'nova@teste.com' }
    });
    fireEvent.change(screen.getByLabelText(/telefone/i), {
      target: { value: '(11) 99999-9999' }
    });
    fireEvent.change(screen.getByLabelText(/endereço/i), {
      target: { value: 'Rua Nova, 123' }
    });
    fireEvent.change(screen.getByLabelText(/cidade/i), {
      target: { value: 'São Paulo' }
    });
    fireEvent.change(screen.getByLabelText(/estado/i), {
      target: { value: 'SP' }
    });

    // Submitar
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    fireEvent.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(companyService.create).toHaveBeenCalledWith({
        name: 'Nova Empresa Teste',
        email: 'nova@teste.com',
        phone: '(11) 99999-9999',
        address: 'Rua Nova, 123',
        city: 'São Paulo',
        state: 'SP',
        status: 'active'
      });
    });
  });

  it('deve mostrar indicador de loading durante cadastro', async () => {
    // Arrange
    const { companyService } = require('@/services/backend');
    companyService.create.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    // Act
    render(<CompaniesPage />);
    
    // Abrir modal e preencher formulário
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    fireEvent.click(novaEmpresaButton);

    await waitFor(() => {
      expect(screen.getByText('Cadastrar Nova Empresa')).toBeInTheDocument();
    });

    // Preencher campos obrigatórios
    fireEvent.change(screen.getByLabelText(/nome da empresa/i), {
      target: { value: 'Teste' }
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'teste@teste.com' }
    });
    fireEvent.change(screen.getByLabelText(/telefone/i), {
      target: { value: '(11) 99999-9999' }
    });
    fireEvent.change(screen.getByLabelText(/endereço/i), {
      target: { value: 'Rua Teste' }
    });
    fireEvent.change(screen.getByLabelText(/cidade/i), {
      target: { value: 'São Paulo' }
    });
    fireEvent.change(screen.getByLabelText(/estado/i), {
      target: { value: 'SP' }
    });

    // Submitar
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    fireEvent.click(submitButton);

    // Assert
    expect(screen.getByText('Cadastrando...')).toBeInTheDocument();
  });

  it('deve permitir cancelar cadastro', async () => {
    // Act
    render(<CompaniesPage />);
    
    // Abrir modal
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    fireEvent.click(novaEmpresaButton);

    await waitFor(() => {
      expect(screen.getByText('Cadastrar Nova Empresa')).toBeInTheDocument();
    });

    // Cancelar
    const cancelButton = screen.getByRole('button', { name: /cancelar/i });
    fireEvent.click(cancelButton);

    // Assert
    await waitFor(() => {
      expect(screen.queryByText('Cadastrar Nova Empresa')).not.toBeInTheDocument();
    });
  });

  it('deve mostrar estado offline', () => {
    // Arrange
    const { useCompanies } = require('@/contexts/AppContext');
    useCompanies.mockReturnValue({
      ...mockCompaniesContext,
      isOnline: false
    });

    // Act
    render(<CompaniesPage />);

    // Assert
    const novaEmpresaButton = screen.getByRole('button', { name: /nova empresa/i });
    expect(novaEmpresaButton).toBeDisabled();
  });
});
