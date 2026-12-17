
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import type {
  InventoryBalance,
  StockMovement,
  StockCount,
} from './types';

interface MovementsQuery {
  page: number;      // 0-based
  size: number;
  branchId?: string;
  productId?: string;
  type?: string;
}

export function useStockMovements(query: MovementsQuery) {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchMovements = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));
      if (query.branchId) params.set('branchId', query.branchId);
      if (query.productId) params.set('productId', query.productId);
      if (query.type) params.set('type', query.type);

      const res = await api.get(`/inventory/movements?${params.toString()}`);
      const payload = res.data?.data ?? res.data;
      setMovements(payload?.content ?? payload ?? []);
      setTotal(payload?.totalElements ?? payload?.length ?? 0);
    } finally {
      setLoading(false);
    }
  }, [query.page, query.size, query.branchId, query.productId, query.type]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));
      if (query.branchId) params.set('branchId', query.branchId);
      if (query.productId) params.set('productId', query.productId);
      if (query.type) params.set('type', query.type);

      const res = await api.get(`/inventory/movements?${params.toString()}`);
      if (!cancelled) {
        const payload = res.data?.data ?? res.data;
        setMovements(payload?.content ?? payload ?? []);
        setTotal(payload?.totalElements ?? payload?.length ?? 0);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [query.page, query.size, query.branchId, query.productId, query.type]);

  return { movements, total, loading, refetch: fetchMovements };
}

export function useInventoryBalances(branchId?: string) {
  const [balances, setBalances] = useState<InventoryBalance[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBalances = useCallback(async () => {
    try {
      const qs = branchId ? `?branchId=${branchId}` : '';
      const res = await api.get(`/inventory/balances${qs}`);
      setBalances(res.data?.data ?? res.data ?? []);
    } finally {
      setLoading(false);
    }
  }, [branchId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const qs = branchId ? `?branchId=${branchId}` : '';
      const res = await api.get(`/inventory/balances${qs}`);
      if (!cancelled) {
        setBalances(res.data?.data ?? res.data ?? []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [branchId]);

  return { balances, loading, refetch: fetchBalances };
}

export function useStockCounts() {
  const [counts, setCounts] = useState<StockCount[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCounts = useCallback(async () => {
    try {
      const res = await api.get('/inventory/stock-counts');
      setCounts(res.data?.data ?? res.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await api.get('/inventory/stock-counts');
      if (!cancelled) {
        setCounts(res.data?.data ?? res.data ?? []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { counts, loading, refetch: fetchCounts };
}