// frontend/src/features/businesses/useEmployees.ts
import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Employee } from "./types";

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await api.get('/business-members');
      const data = res.data?.data ?? res.data ?? [];
      setEmployees(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Could not load employees"));
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/business-members');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setEmployees(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, "Could not load employees"));
          setEmployees([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { employees, loading, error, refetch: fetchEmployees };
}
