import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

export interface AuditEntry {
  id: string;
  actorName?: string;
  entityType: string;
  entityId?: string;
  action: string;
  details?: string;
  createdAt: string;
}

export function useAuditLogs() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = useCallback(async () => {
    try {
      const res = await api.get('/audit-logs');
      const data = res.data?.data ?? res.data ?? [];
      setLogs(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load audit logs'));
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/audit-logs');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setLogs(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load audit logs'));
          setLogs([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { logs, loading, error, refetch: fetchLogs };
}