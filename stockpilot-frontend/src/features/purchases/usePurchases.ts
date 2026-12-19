// frontend/src/features/purchases/usePurchases.ts
import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api";
import type { PurchaseOrder } from "./types";

interface Query {
  page: number;
  size: number;
  status?: string;
}

export function usePurchases(query: Query) {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set("page", String(query.page));
      params.set("size", String(query.size));
      if (query.status) params.set("status", query.status);

      const res = await api.get(`/purchase-orders?${params.toString()}`);
      const payload = res.data?.data ?? res.data;
      const rows = Array.isArray(payload?.content)
        ? payload.content
        : Array.isArray(payload)
          ? payload
          : [];
      setOrders(rows);
      setTotal(payload?.totalElements ?? rows.length);
      setError(null);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Could not load purchase orders";
      setError(msg);
      setOrders([]);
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
        params.set("page", String(query.page));
        params.set("size", String(query.size));
        if (query.status) params.set("status", query.status);

        const res = await api.get(`/purchase-orders?${params.toString()}`);
        if (!cancelled) {
          const payload = res.data?.data ?? res.data;
          const rows = Array.isArray(payload?.content)
            ? payload.content
            : Array.isArray(payload)
              ? payload
              : [];
          setOrders(rows);
          setTotal(payload?.totalElements ?? rows.length);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Could not load purchase orders";
          setError(msg);
          setOrders([]);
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

  return { orders, total, loading, error, refetch: fetchOrders };
}
