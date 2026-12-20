import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Customer } from "./types";

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = useCallback(async () => {
    try {
      const res = await api.get("/customers");
      const data = res.data?.data ?? res.data ?? [];
      setCustomers(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Could not load customers"));
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get("/customers");
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setCustomers(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, "Could not load customers"));
          setCustomers([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { customers, loading, error, refetch: fetchCustomers };
}
