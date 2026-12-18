// frontend/src/features/units/useUnits.ts
import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api";
import { getErrorMessage } from "../../utils/errorHelper";

export interface Unit {
  id: string;
  name: string;
  abbreviation: string; // not "code"
  status: "ACTIVE" | "INACTIVE";
}
export function useUnits() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUnits = useCallback(async () => {
    try {
      const res = await api.get("/units");
      const data = res.data?.data ?? res.data ?? [];
      setUnits(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Could not load units"));
      setUnits([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get("/units");
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setUnits(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, "Could not load units"));
          setUnits([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { units, loading, error, refetch: fetchUnits };
}
