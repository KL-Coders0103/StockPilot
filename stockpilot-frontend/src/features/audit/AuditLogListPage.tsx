import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAuditLogs } from './useAuditLogs';
import type { AuditEntry } from './useAuditLogs';

export default function AuditLogListPage() {
  const { logs, loading, error, refetch } = useAuditLogs();

  const columns: Column<AuditEntry>[] = [
    {
      key: 'createdAt',
      header: 'Timestamp',
      render: (l) => new Date(l.createdAt).toLocaleString(),
    },
    { key: 'actorName', header: 'Actor', render: (l) => l.actorName || '—' },
    {
      key: 'action',
      header: 'Action',
      render: (l) => <Badge variant="info">{l.action}</Badge>,
    },
    { key: 'entityType', header: 'Entity' },
    { key: 'entityId', header: 'Entity ID', render: (l) => l.entityId || '—' },
    { key: 'details', header: 'Details', render: (l) => l.details || '—' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Audit Logs"
        subtitle="Trace important business actions (US-AUD-01)"
      />
      {!loading && error ? (
        <EmptyState title="Could not load audit logs" description={error} action={<Button onClick={refetch}>Retry</Button>} />
      ) : (
        <DataTable
          columns={columns}
          data={logs}
          rowKey={(l) => l.id}
          loading={loading}
          emptyTitle="No audit entries"
          emptyDescription="Important actions will be recorded with actor, timestamp and entity."
        />
      )}
    </div>
  );
}