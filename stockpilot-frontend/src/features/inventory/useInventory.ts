// frontend/src/features/inventory/useInventory.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type {
  InventoryBalance,
  StockCount,
  StockMovement,
} from './types';

export interface MovementsQuery {
  page: number; // 0-based
  size: number;
  branchId?: string;
  productId?: string;
  type?: string;
}

/* ============================================================================
 * 1. Stock Movements (Immutable Ledger — US-INV-07)
 * ========================================================================== */
export function useStockMovements(query: MovementsQuery) {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      const rows = Array.isArray(payload?.content)
        ? payload.content
        : Array.isArray(payload)
        ? payload
        : [];
      setMovements(rows);
      setTotal(payload?.totalElements ?? rows.length);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load stock movements'));
      setMovements([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [query.page, query.size, query.branchId, query.productId, query.type]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams();
        params.set('page', String(query.page));
        params.set('size', String(query.size));
        if (query.branchId) params.set('branchId', query.branchId);
        if (query.productId) params.set('productId', query.productId);
        if (query.type) params.set('type', query.type);

        const res = await api.get(`/inventory/movements?${params.toString()}`);
        if (!cancelled) {
          const payload = res.data?.data ?? res.data;
          const rows = Array.isArray(payload?.content)
            ? payload.content
            : Array.isArray(payload)
            ? payload
            : [];
          setMovements(rows);
          setTotal(payload?.totalElements ?? rows.length);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load stock movements'));
          setMovements([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [query.page, query.size, query.branchId, query.productId, query.type]);

  return { movements, total, loading, error, refetch: fetchMovements };
}

/* ============================================================================
 * 2. Inventory Balances (FR-INV-001)
 * ========================================================================== */
export function useInventoryBalances(branchId?: string) {
  const [balances, setBalances] = useState<InventoryBalance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBalances = useCallback(async () => {
    try {
      const qs = branchId ? `?branchId=${branchId}` : '';
      const res = await api.get(`/inventory/balances${qs}`);
      const data = res.data?.data ?? res.data ?? [];
      setBalances(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load inventory balances'));
      setBalances([]);
    } finally {
      setLoading(false);
    }
  }, [branchId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const qs = branchId ? `?branchId=${branchId}` : '';
        const res = await api.get(`/inventory/balances${qs}`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setBalances(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load inventory balances'));
          setBalances([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [branchId]);

  return { balances, loading, error, refetch: fetchBalances };
}

/* ============================================================================
 * 3. Stock Counts (US-INV-04)
 * ========================================================================== */
export function useStockCounts() {
  const [counts, setCounts] = useState<StockCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCounts = useCallback(async () => {
    try {
      const res = await api.get('/inventory/stock-counts');
      const data = res.data?.data ?? res.data ?? [];
      setCounts(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load stock counts'));
      setCounts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/inventory/stock-counts');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setCounts(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load stock counts'));
          setCounts([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { counts, loading, error, refetch: fetchCounts };
}