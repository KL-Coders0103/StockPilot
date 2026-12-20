import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

export interface PurchaseReturn {
  id: string;
  poId: string;
  poNumber?: string;
  status: 'SUBMITTED' | 'COMPLETED' | 'CANCELLED';
  totalAmount: number;
  reason?: string;
  createdAt: string;
}

export function usePurchaseReturns() {
  const [returns, setReturns] = useState<PurchaseReturn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReturns = useCallback(async () => {
    try {
      const res = await api.get('/purchase-returns');
      const data = res.data?.data ?? res.data ?? [];
      setReturns(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load purchase returns'));
      setReturns([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/purchase-returns');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setReturns(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load purchase returns'));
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