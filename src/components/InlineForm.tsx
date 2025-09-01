'use client';

import { ReactNode } from 'react';

interface InlineFormProps {
  isVisible: boolean;
  title: string;
  onCancel: () => void;
  children: ReactNode;
  className?: string;
}

export default function InlineForm({ 
  isVisible, 
  title, 
  onCancel, 
  children,
  className = ''
}: InlineFormProps) {
  if (!isVisible) return null;

  return (
    <div className={`bg-white p-6 rounded-lg shadow mb-6 ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          aria-label="Fechar formulário"
        >
          ×
        </button>
      </div>
      {children}
    </div>
  );
}

// Componente para botões de ação do formulário
interface FormActionsProps {
  onSubmit?: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  submitDisabled?: boolean;
}

export function FormActions({
  onSubmit,
  onCancel,
  isLoading = false,
  submitLabel = 'Salvar',
  cancelLabel = 'Cancelar',
  submitDisabled = false
}: FormActionsProps) {
  return (
    <div className="flex gap-2 pt-4">
      {onSubmit && (
        <button
          type="submit"
          disabled={isLoading || submitDisabled}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {isLoading ? 'Salvando...' : submitLabel}
        </button>
      )}
      <button
        type="button"
        onClick={onCancel}
        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
      >
        {cancelLabel}
      </button>
    </div>
  );
}

// Componente para input padrão
interface FormInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  className?: string;
}

export function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  placeholder,
  className = ''
}: FormInputProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

// Componente para select padrão
interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  className?: string;
}

export function FormSelect({
  label,
  value,
  onChange,
  options,
  required = false,
  className = ''
}: FormSelectProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// Componente para textarea padrão
interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  className?: string;
}

export function FormTextarea({
  label,
  value,
  onChange,
  required = false,
  placeholder,
  rows = 3,
  className = ''
}: FormTextareaProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        required={required}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
