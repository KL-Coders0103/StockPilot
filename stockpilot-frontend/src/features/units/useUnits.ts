import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';

export interface Unit {
  id: string;
  name: string;
  code: string;
  allowDecimal: boolean;
}

export function useUnits() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUnits = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/units');
      // Handles ApiResponse envelope: res.data.data
      setUnits(res.data?.data ?? res.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await api.get('/units');
      if (!cancelled) {
        setUnits(res.data?.data ?? res.data ?? []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { units, loading, refetch: fetchUnits };
}