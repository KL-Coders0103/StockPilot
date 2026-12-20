import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { LoyaltyProgram, LoyaltyTransaction } from './types';

export function useLoyaltyProgram() {
  const [program, setProgram] = useState<LoyaltyProgram | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProgram = useCallback(async () => {
    try {
      const res = await api.get('/loyalty/program');
      setProgram(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load loyalty program'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/loyalty/program');
        if (!cancelled) {
          setProgram(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load loyalty program'));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { program, loading, error, refetch: fetchProgram };
}

export function useLoyaltyTransactions() {
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    try {
      const res = await api.get('/loyalty/transactions');
      const data = res.data?.data ?? res.data ?? [];
      setTransactions(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load loyalty transactions'));
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/loyalty/transactions');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setTransactions(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load loyalty transactions'));
          setTransactions([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { transactions, loading, error, refetch: fetchTransactions };
}