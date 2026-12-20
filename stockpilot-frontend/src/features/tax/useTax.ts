import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { EInvoiceRecord, GstConfig } from './types';

export function useGstConfig() {
  const [config, setConfig] = useState<GstConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchConfig = useCallback(async () => {
    try {
      const res = await api.get('/tax/config');
      setConfig(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load GST configuration'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/tax/config');
        if (!cancelled) {
          setConfig(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) setError(getErrorMessage(err, 'Could not load GST configuration'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { config, loading, error, refetch: fetchConfig };
}

export function useEInvoices() {
  const [items, setItems] = useState<EInvoiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInvoices = useCallback(async () => {
    try {
      const res = await api.get('/tax/e-invoices');
      const data = res.data?.data ?? res.data ?? [];
      setItems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load e-invoices'));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/tax/e-invoices');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load e-invoices'));
          setItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { items, loading, error, refetch: fetchInvoices };
}