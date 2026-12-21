import React from 'react';
import Badge from './Badge';

export interface StockIndicatorProps {
  onHandQty: number;
  reorderLevel?: number;
  reserved?: number;
  showCounts?: boolean;
  className?: string;
}

export const StockIndicator: React.FC<StockIndicatorProps> = ({
  onHandQty,
  reorderLevel = 0,
  reserved = 0,
  showCounts = true,
  className = '',
}) => {
  const available = onHandQty - reserved;
  const status =
    available <= 0
      ? { label: 'Out of Stock', variant: 'danger' as const }
      : available <= reorderLevel
      ? { label: 'Low Stock', variant: 'warning' as const }
      : { label: 'In Stock', variant: 'success' as const };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Badge variant={status.variant} dot>
        {status.label}
      </Badge>
      {showCounts && (
        <span className="text-xs text-(--color-text-muted)">
          {available} avail
          {reserved > 0 ? ` (${reserved} reserved)` : ''}
        </span>
      )}
    </span>
  );
};

export default StockIndicator;

