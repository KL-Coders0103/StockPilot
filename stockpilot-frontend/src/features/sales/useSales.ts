// frontend/src/features/sales/useSales.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Sale } from './types';

interface SalesQuery {
  page: number;
  size: number;
  status?: string;
}

export function useSales(query: SalesQuery) {
  const [sales, setSales] = useState<Sale[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSales = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set('page', String(query.page));
      params.set('size', String(query.size));
      if (query.status) params.set('paymentStatus', query.status);

      const res = await api.get(`/sales?${params.toString()}`);
      const payload = res.data?.data ?? res.data;
      const rows = Array.isArray(payload?.content)
        ? payload.content
        : Array.isArray(payload)
        ? payload
        : [];
      setSales(rows);
      setTotal(payload?.totalElements ?? rows.length);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load sales'));
      setSales([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [query.page, query.size, query.status]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams();
        params.set('page', String(query.page));
        params.set('size', String(query.size));
        if (query.status) params.set('paymentStatus', query.status);

        const res = await api.get(`/sales?${params.toString()}`);
        if (!cancelled) {
          const payload = res.data?.data ?? res.data;
          const rows = Array.isArray(payload?.content)
            ? payload.content
            : Array.isArray(payload)
            ? payload
            : [];
          setSales(rows);
          setTotal(payload?.totalElements ?? rows.length);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load sales'));
          setSales([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [query.page, query.size, query.status]);

  return { sales, total, loading, error, refetch: fetchSales };
}