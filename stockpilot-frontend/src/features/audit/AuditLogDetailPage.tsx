import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import AuditLogTimeline from '../../components/ui/AuditLogTimeline';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { AuditEntry } from './useAuditLogs';

export default function AuditLogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [entry, setEntry] = useState<AuditEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/audit-logs/${id}`);
        if (!cancelled) {
          setEntry(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load audit entry'));
          setEntry(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <div className="sp-page"><SkeletonLoader height="180px" /></div>;
  if (error || !entry) {
    return (
      <div className="sp-page">
        <PageHeader title="Audit Log Details" backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} />
        <ErrorState title={error ? 'Could not load audit log' : 'Audit entry not found'} description={error ?? 'No audit log entry matches this ID.'} />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader title={`Audit Entry · ${entry.action}`} subtitle={`${entry.entityType}${entry.entityId ? ` #${entry.entityId}` : ''}`} backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} actions={<Badge variant="info">{entry.entityType}</Badge>} />
      <Card padding="lg">
        <CardHeader title="Event Timeline" />
        <CardBody>
          <AuditLogTimeline entries={[{ id: entry.id, timestamp: entry.createdAt, actor: entry.actorName, action: entry.action, details: entry.details }]} />
        </CardBody>
      </Card>
    </div>
  );
}
