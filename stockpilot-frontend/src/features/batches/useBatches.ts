// frontend/src/features/batches/useBatches.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Batch } from './types';

interface Query {
  filter?: 'all' | 'expiring' | 'expired';
}

export function useBatches(query: Query = {}) {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBatches = useCallback(async () => {
    try {
      const qs = query.filter && query.filter !== 'all' ? `?filter=${query.filter}` : '';
      const res = await api.get(`/batches${qs}`);
      const data = res.data?.data ?? res.data ?? [];
      setBatches(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load batches'));
      setBatches([]);
    } finally {
      setLoading(false);
    }
  }, [query.filter]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const qs = query.filter && query.filter !== 'all' ? `?filter=${query.filter}` : '';
        const res = await api.get(`/batches${qs}`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setBatches(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load batches'));
          setBatches([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [query.filter]);

  return { batches, loading, error, refetch: fetchBatches };
}