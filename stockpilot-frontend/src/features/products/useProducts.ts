// frontend/src/features/products/useProducts.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import type { Product } from './types';

export interface ProductsQuery {
  page: number;
  size: number;
  search?: string;
  categoryId?: string;
}

export function useProducts(query: ProductsQuery) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));
      if (query.search) params.set('search', query.search);
      if (query.categoryId) params.set('categoryId', query.categoryId);

      const res = await api.get(`/products?${params.toString()}`);
      const payload = res.data?.data ?? res.data;
      setProducts(payload?.content ?? payload ?? []);
      setTotal(payload?.totalElements ?? payload?.length ?? 0);
    } finally {
      setLoading(false);
    }
  }, [query.page, query.size, query.search, query.categoryId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams();
        params.set('page', String(query.page));
        params.set('size', String(query.size));
        if (query.search) params.set('search', query.search);
        if (query.categoryId) params.set('categoryId', query.categoryId);

        const res = await api.get(`/products?${params.toString()}`);
        if (!cancelled) {
          const payload = res.data?.data ?? res.data;
          setProducts(payload?.content ?? payload ?? []);
          setTotal(payload?.totalElements ?? payload?.length ?? 0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [query.page, query.size, query.search, query.categoryId]);

  return { products, total, loading, refetch: fetchProducts };
}

export async function getProductDetail(id: string): Promise<Product> {
  const res = await api.get(`/products/${id}`);
  return res.data?.data ?? res.data;
}