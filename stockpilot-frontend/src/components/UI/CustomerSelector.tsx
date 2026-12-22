import React from 'react';
import Select from './Select';
import { useCustomers } from '../../features/customers/useCustomers';

export interface CustomerSelectorProps {
  label?: string;
  value: string;
  onChange: (customerId: string) => void;
  placeholder?: string;
  includeWalkInOption?: boolean;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export const CustomerSelector: React.FC<CustomerSelectorProps> = ({
  label = 'Customer',
  value,
  onChange,
  placeholder = 'Select customer',
  includeWalkInOption = true,
  required,
  error,
  disabled,
  className = '',
}) => {
  const { customers, loading } = useCustomers();

  const options = [
    ...(includeWalkInOption ? [{ value: '', label: 'Walk-in customer' }] : []),
    ...customers.map((c) => ({
      value: c.id,
      label: c.phone ? `${c.name} (${c.phone})` : c.name,
    })),
  ];

  return (
    <Select
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={includeWalkInOption ? undefined : loading ? 'Loading customers...' : placeholder}
      options={options}
      required={required}
      error={error}
      disabled={disabled || loading}
      className={className}
    />
  );
};

export default CustomerSelector;

