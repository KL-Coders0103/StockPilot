import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { StockMovement } from './types';

export default function StockTransferDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [transfer, setTransfer] = useState<StockMovement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/inventory/transfers/${id}`);
        if (!cancelled) {
          setTransfer(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load transfer details'));
          setTransfer(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="180px" />
      </div>
    );
  }

  if (error || !transfer) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Stock Transfer Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load transfer' : 'Transfer not found'}
          description={error ?? 'No transfer matches this ID.'}
        />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={`Transfer #${transfer.id.slice(0, 8)}`}
        subtitle={new Date(transfer.createdAt).toLocaleString()}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Badge variant="info">{transfer.type}</Badge>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Product" />
          <CardBody className="text-sm space-y-1">
            <div className="font-medium">{transfer.productName || transfer.productId}</div>
            <div className="text-(--color-text-muted)">SKU: {transfer.sku || '—'}</div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Quantity" />
          <CardBody className="text-2xl font-bold">{Math.abs(transfer.quantity)}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Branch & Reference" />
          <CardBody className="text-sm space-y-1">
            <div>Branch: {transfer.branchName || transfer.branchId}</div>
            <div>Ref: {transfer.reference || transfer.reason || '—'}</div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

