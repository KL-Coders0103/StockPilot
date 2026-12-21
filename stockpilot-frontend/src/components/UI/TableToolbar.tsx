import React from 'react';
import { Search } from 'lucide-react';
import Input from './Input';

export interface TableToolbarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const TableToolbar: React.FC<TableToolbarProps> = ({
  search = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters,
  actions,
  className = '',
}) => (
  <div className={`sp-toolbar ${className}`}>
    <div className="sp-toolbar__left">
      {onSearchChange && (
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          leftIcon={<Search size={16} />}
          className="sp-toolbar__search"
        />
      )}
      {filters}
    </div>
    {actions && <div className="sp-toolbar__right">{actions}</div>}
  </div>
);

export default TableToolbar;

