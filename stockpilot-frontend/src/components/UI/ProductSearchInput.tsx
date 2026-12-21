import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import Input from './Input';
import LoadingSpinner from './LoadingSpinner';
import { api } from '../../services/api';
import type { Product } from '../../features/products/types';

export interface ProductSearchInputProps {
  label?: string;
  placeholder?: string;
  onChange: (product: Product) => void;
  className?: string;
}

export const ProductSearchInput: React.FC<ProductSearchInputProps> = ({
  label,
  placeholder = 'Search product by name, SKU or barcode...',
  onChange,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      (async () => {
        setLoading(true);
        try {
          const res = await api.get(
            `/products?page=0&size=8&search=${encodeURIComponent(trimmed)}`,
          );
          if (!cancelled) {
            const payload = res.data?.data ?? res.data;
            const rows = Array.isArray(payload?.content)
              ? payload.content
              : Array.isArray(payload)
              ? payload
              : [];
            setResults(rows);
            setOpen(true);
          }
        } catch {
          if (!cancelled) setResults([]);
        } finally {
          if (!cancelled) setLoading(false);
        }
      })();
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const handleSelect = (product: Product) => {
    onChange(product);
    setQuery(product.name);
    setOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <Input
        label={label}
        value={query}
        placeholder={placeholder}
        leftIcon={<Search size={16} />}
        rightIcon={loading ? <LoadingSpinner size="sm" /> : undefined}
        onChange={(e) => {
          const val = e.target.value;
          setQuery(val);
          if (val.trim().length < 2) {
            setResults([]);
            setOpen(false);
          }
        }}
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onFocus={() => {
          if (results.length > 0 && query.trim().length >= 2) setOpen(true);
        }}
      />
      {open && (
        <div className="sp-search-dropdown" role="listbox">
          {results.length === 0 ? (
            <div className="px-3 py-2 text-sm text-(--color-text-muted)">
              No products found
            </div>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                type="button"
                role="option"
                aria-selected={false}
                className="sp-search-dropdown__item"
                onMouseDown={() => handleSelect(p)}
              >
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-(--color-text-muted)">
                    SKU: {p.sku}
                    {p.barcode ? ` · ${p.barcode}` : ''}
                  </div>
                </div>
                <span className="text-xs text-(--color-text-muted)">
                  {p.onHandQty ?? 0} in stock
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ProductSearchInput;

