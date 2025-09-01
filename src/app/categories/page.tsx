'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { PageLoading } from '../../components/Loading';
import InlineForm, { FormInput, FormTextarea, FormActions } from '../../components/InlineForm';

type Category = {
  id: string;
  nome: string;
  descricao: string;
  ativo: boolean;
  ordem: number;
  createdAt: string;
  updatedAt: string;
};

type CategoryForm = Omit<Category, 'id' | 'createdAt' | 'updatedAt'>;

export default function Categories() {
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryForm>({
    nome: '',
    descricao: '',
    ativo: true,
    ordem: 1
  });

  const queryClient = useQueryClient();

  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await api.get('/admin/categories');
      return res.data;
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: CategoryForm) => {
      const res = await api.post('/admin/categories', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      resetForm();
      alert('Categoria cadastrada com sucesso!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Erro ao cadastrar categoria');
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: CategoryForm }) => {
      const res = await api.put(`/admin/categories/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      resetForm();
      alert('Categoria atualizada com sucesso!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Erro ao atualizar categoria');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/admin/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      alert('Categoria removida com sucesso!');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Erro ao remover categoria');
    }
  });

  const toggleStatusMutation = useMutation({
    mutationFn: async ({ id, ativo }: { id: string; ativo: boolean }) => {
      const res = await api.patch(`/admin/categories/${id}/status`, { ativo });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      alert('Status da categoria atualizado!');
    }
  });

  function resetForm() {
    setForm({
      nome: '',
      descricao: '',
      ativo: true,
      ordem: Math.max(...categories.map(c => c.ordem), 0) + 1
    });
    setShowForm(false);
    setEditingCategory(null);
  }

  function startEdit(category: Category) {
    setEditingCategory(category);
    setForm({
      nome: category.nome,
      descricao: category.descricao,
      ativo: category.ativo,
      ordem: category.ordem
    });
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingCategory) {
      updateMutation.mutate({ id: editingCategory.id, data: form });
    } else {
      createMutation.mutate(form);
    }
  }

  function handleDelete(category: Category) {
    if (confirm(`Tem certeza que deseja remover a categoria "${category.nome}"?\n\nEsta ação não pode ser desfeita e pode afetar preços existentes.`)) {
      deleteMutation.mutate(category.id);
    }
  }

  function toggleStatus(category: Category) {
    toggleStatusMutation.mutate({ id: category.id, ativo: !category.ativo });
  }

  // Ordenar categorias por ordem
  const sortedCategories = [...categories].sort((a, b) => a.ordem - b.ordem);

  if (isLoading) return <PageLoading />;

  return (
    <div className="space-y-6">{/* Removido Layout wrapper */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Categorias de Guincho</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Adicionar Categoria
        </button>
      </div>

      {/* Informações sobre categorias */}
      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">💡 Sobre as Categorias</h3>
        <div className="text-sm text-blue-700">
          <p>• As categorias definem os tipos de guincho disponíveis (Leve, Pesado, Plataforma, etc.)</p>
          <p>• Cada categoria é usada na tabela de preços para definir valores específicos</p>
          <p>• A ordem determina como as categorias aparecem nos formulários</p>
          <p>• Categorias inativas não aparecem para novos cadastros, mas mantêm dados históricos</p>
        </div>
      </div>

      {/* Formulário Inline */}
      <InlineForm 
        isVisible={showForm}
        title={editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
        onCancel={resetForm}
      >
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Nome da Categoria"
            value={form.nome}
            onChange={(value) => setForm({ ...form, nome: value })}
            required
            placeholder="Ex: Leve, Pesado, Plataforma"
          />
          
          <FormInput
            label="Ordem de Exibição"
            type="number"
            value={form.ordem.toString()}
            onChange={(value) => setForm({ ...form, ordem: parseInt(value) || 1 })}
            required
          />
          
          <FormTextarea
            label="Descrição"
            value={form.descricao}
            onChange={(value) => setForm({ ...form, descricao: value })}
            placeholder="Descreva o tipo de guincho e suas características..."
            className="md:col-span-2"
          />
          
          <div className="flex items-center md:col-span-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.ativo}
                onChange={(e) => setForm({ ...form, ativo: e.target.checked })}
              />
              Categoria Ativa
            </label>
          </div>
          
          <FormActions
            onCancel={resetForm}
            isLoading={createMutation.isPending || updateMutation.isPending}
            submitLabel={editingCategory ? 'Atualizar' : 'Criar Categoria'}
          />
        </form>
      </InlineForm>

      <div className="bg-white rounded-lg shadow">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 text-left">Ordem</th>
              <th className="p-3 text-left">Nome</th>
              <th className="p-3 text-left">Descrição</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Criada em</th>
              <th className="p-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {sortedCategories.map((category) => (
              <tr key={category.id} className="border-t">
                <td className="p-3 text-center font-medium">{category.ordem}</td>
                <td className="p-3 font-semibold">{category.nome}</td>
                <td className="p-3 text-sm text-gray-600">
                  {category.descricao || 'Sem descrição'}
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    category.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {category.ativo ? 'Ativa' : 'Inativa'}
                  </span>
                </td>
                <td className="p-3 text-sm text-gray-500">
                  {new Date(category.createdAt).toLocaleDateString('pt-BR')}
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(category)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm"
                      title="Editar categoria"
                    >
                      ✏️ Editar
                    </button>
                    <button
                      onClick={() => toggleStatus(category)}
                      className={`px-2 py-1 rounded text-sm text-white ${
                        category.ativo ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
                      }`}
                      title={category.ativo ? 'Desativar categoria' : 'Ativar categoria'}
                    >
                      {category.ativo ? '🔒 Desativar' : '🔓 Ativar'}
                    </button>
                    <button
                      onClick={() => handleDelete(category)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                      title="Excluir categoria"
                    >
                      🗑️ Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {categories.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <div className="text-4xl mb-4">🚛</div>
            <p className="text-lg mb-2">Nenhuma categoria cadastrada ainda</p>
            <p className="text-sm mb-4">Comece criando suas primeiras categorias de guincho</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Criar primeira categoria
            </button>
          </div>
        )}
      </div>

      {/* Categorias sugeridas */}
      {categories.length === 0 && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-yellow-800 mb-3">💡 Sugestões de Categorias</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-yellow-700">🚗 Leve</h4>
              <p className="text-yellow-600">Para carros, motos e veículos pequenos</p>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-700">🚚 Pesado</h4>
              <p className="text-yellow-600">Para caminhões e veículos grandes</p>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-700">🛻 Plataforma</h4>
              <p className="text-yellow-600">Para transporte em plataforma</p>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-700">🏗️ Munck</h4>
              <p className="text-yellow-600">Para içamento e cargas especiais</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
