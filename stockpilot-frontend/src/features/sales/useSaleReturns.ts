import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

export interface SaleReturn {
  id: string;
  saleId: string;
  invoiceNumber?: string;
  status: 'SUBMITTED' | 'COMPLETED' | 'CANCELLED';
  totalAmount: number;
  createdAt: string;
}

export function useSaleReturns() {
  const [returns, setReturns] = useState<SaleReturn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReturns = useCallback(async () => {
    try {
      const res = await api.get('/sales-returns');
      const data = res.data?.data ?? res.data ?? [];
      setReturns(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load sales returns'));
      setReturns([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/sales-returns');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setReturns(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load sales returns'));
          setReturns([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { returns, loading, error, refetch: fetchReturns };
}