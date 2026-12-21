import React from 'react';
import Select from './Select';
import { useSuppliers } from '../../features/suppliers/useSuppliers';

export interface SupplierSelectorProps {
  label?: string;
  value: string;
  onChange: (supplierId: string) => void;
  placeholder?: string;
  includeAllOption?: boolean;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export const SupplierSelector: React.FC<SupplierSelectorProps> = ({
  label = 'Supplier',
  value,
  onChange,
  placeholder = 'Select supplier',
  includeAllOption = false,
  required,
  error,
  disabled,
  className = '',
}) => {
  const { suppliers, loading } = useSuppliers();

  const options = [
    ...(includeAllOption ? [{ value: '', label: 'All suppliers' }] : []),
    ...suppliers.map((s) => ({
      value: s.id,
      label: s.name,
    })),
  ];

  return (
    <Select
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={includeAllOption ? undefined : loading ? 'Loading suppliers...' : placeholder}
      options={options}
      required={required}
      error={error}
      disabled={disabled || loading}
      className={className}
    />
  );
};

export default SupplierSelector;

