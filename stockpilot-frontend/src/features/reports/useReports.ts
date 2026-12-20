import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type {
  InventoryValuationItem,
  ProductPerformanceItem,
  SalesReportSummary,
} from './types';

export function useSalesReport() {
  const [data, setData] = useState<SalesReportSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = useCallback(async () => {
    try {
      const res = await api.get('/reports/sales');
      setData(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load sales report'));
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/sales');
        if (!cancelled) {
          setData(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load sales report'));
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error, refetch: fetchReport };
}

export function useInventoryValuation() {
  const [items, setItems] = useState<InventoryValuationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchValuation = useCallback(async () => {
    try {
      const res = await api.get('/reports/inventory-valuation');
      const data = res.data?.data ?? res.data ?? [];
      setItems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load inventory valuation'));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/inventory-valuation');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load inventory valuation'));
          setItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { items, loading, error, refetch: fetchValuation };
}

export function useProductPerformance() {
  const [items, setItems] = useState<ProductPerformanceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPerformance = useCallback(async () => {
    try {
      const res = await api.get('/reports/product-performance');
      const data = res.data?.data ?? res.data ?? [];
      setItems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load product performance'));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/product-performance');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load product performance'));
          setItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { items, loading, error, refetch: fetchPerformance };
}