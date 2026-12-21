import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierNotification {
  id: string;
  title: string;
  message: string;
  isRead?: boolean;
  createdAt: string;
}

export default function SupplierNotificationsPage() {
  const [items, setItems] = useState<SupplierNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/supplier-portal/notifications');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load notifications'));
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

  return (
    <div className="sp-page">
      <PageHeader title="Supplier Notifications" subtitle="Updates regarding assigned purchase orders and invoice reviews" />
      {loading ? (
        <SkeletonLoader height="140px" />
      ) : error ? (
        <ErrorState description={error} />
      ) : items.length === 0 ? (
        <EmptyState title="No notifications" description="You are all caught up." />
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <Card key={n.id} padding="md">
              <CardBody className="flex justify-between items-start gap-4">
                <div>
                  <div className="font-semibold text-sm">{n.title}</div>
                  <p className="text-sm text-(--color-text-muted) mt-1">{n.message}</p>
                  <div className="text-xs text-(--color-text-muted) mt-2">{new Date(n.createdAt).toLocaleString()}</div>
                </div>
                {!n.isRead && <Badge variant="info">New</Badge>}
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
