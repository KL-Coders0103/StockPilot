// frontend/src/features/suppliers/useSuppliers.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Supplier } from './types';

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSuppliers = useCallback(async () => {
    try {
      const res = await api.get('/suppliers');
      const data = res.data?.data ?? res.data ?? [];
      setSuppliers(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load suppliers'));
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/suppliers');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setSuppliers(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load suppliers'));
          setSuppliers([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { suppliers, loading, error, refetch: fetchSuppliers };
}