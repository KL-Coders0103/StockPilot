import React from 'react';
import Select from './Select';
import { useBranches } from '../../features/businesses/useBranches';

export interface BranchSelectorProps {
  label?: string;
  value: string;
  onChange: (branchId: string) => void;
  placeholder?: string;
  includeAllOption?: boolean;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export const BranchSelector: React.FC<BranchSelectorProps> = ({
  label = 'Branch',
  value,
  onChange,
  placeholder = 'Select branch',
  includeAllOption = false,
  required,
  error,
  disabled,
  className = '',
}) => {
  const { branches, loading } = useBranches();

  const options = [
    ...(includeAllOption ? [{ value: '', label: 'All branches' }] : []),
    ...branches.map((b) => ({
      value: b.id,
      label: b.code ? `${b.name} (${b.code})` : b.name,
    })),
  ];

  return (
    <Select
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={includeAllOption ? undefined : loading ? 'Loading branches...' : placeholder}
      options={options}
      required={required}
      error={error}
      disabled={disabled || loading}
      className={className}
    />
  );
};

export default BranchSelector;

