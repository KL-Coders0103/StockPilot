// frontend/src/features/products/useProducts.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import type { Product } from './types';

interface Query {
  page: number;
  size: number;
  search?: string;
  categoryId?: string;
}

export function useProducts(query: Query) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));

      // Backend has a separate /search endpoint with `q` param
      const url = query.search
        ? `/products/search?q=${encodeURIComponent(query.search)}&${params.toString()}`
        : `/products?${params.toString()}`;

      const res = await api.get(url);
      const payload = res.data?.data ?? res.data;
      setProducts(payload?.content ?? payload ?? []);
      setTotal(payload?.totalElements ?? payload?.length ?? 0);
    } finally {
      setLoading(false);
    }
  }, [query.page, query.size, query.search]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));

      const url = query.search
        ? `/products/search?q=${encodeURIComponent(query.search)}&${params.toString()}`
        : `/products?${params.toString()}`;

      const res = await api.get(url);
      if (!cancelled) {
        const payload = res.data?.data ?? res.data;
        setProducts(payload?.content ?? payload ?? []);
        setTotal(payload?.totalElements ?? payload?.length ?? 0);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [query.page, query.size, query.search]);

  return { products, total, loading, refetch: fetchProducts };
}

export async function getProductDetail(id: string): Promise<Product> {
  const res = await api.get(`/products/${id}`);
  return res.data?.data ?? res.data;
}