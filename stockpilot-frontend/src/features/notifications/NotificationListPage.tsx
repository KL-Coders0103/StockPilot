import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useNotifications } from './useNotifications';
import { Link } from 'react-router-dom';
import type { NotificationItem } from './types';

const TYPE_VARIANT: Record<NotificationItem['type'], 'warning' | 'danger' | 'info' | 'neutral'> = {
  LOW_STOCK: 'warning',
  EXPIRY: 'danger',
  PURCHASE: 'info',
  SYSTEM: 'neutral',
};

export default function NotificationListPage() {
  const { items, loading, error, refetch } = useNotifications();

  const columns: Column<NotificationItem>[] = [
    {
      key: 'title',
      header: 'Notification',
      render: (n) => (
        <div>
          <div className="font-medium">{n.title}</div>
          <div className="text-xs text-gray-500">{n.message}</div>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (n) => (
        <Badge variant={TYPE_VARIANT[n.type]} dot>
          {n.type.replace('_', ' ')}
        </Badge>
      ),
    },
    {
      key: 'isRead',
      header: 'Status',
      render: (n) => (
        <Badge variant={n.isRead ? 'success' : 'warning'}>
          {n.isRead ? 'Read' : 'Unread'}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (n) => new Date(n.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Notifications"
        subtitle="Low stock, expiry and purchase alerts (US-NOTIF-01)"
        actions={
          <Link to="preferences">
            <Button variant="secondary">Preferences</Button>
          </Link>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load notifications"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={items}
          rowKey={(n) => n.id}
          loading={loading}
          emptyTitle="No notifications"
          emptyDescription="Alerts will appear here when stock is low, expiring, or purchase orders need attention."
        />
      )}
    </div>
  );
}