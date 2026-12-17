import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';

export interface Category {
  id: string;
  name: string;
  description?: string;
  productCount?: number;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/categories');
      setCategories(res.data?.data ?? res.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await api.get('/categories');
      if (!cancelled) {
        setCategories(res.data?.data ?? res.data ?? []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { categories, loading, refetch: fetchCategories };
}