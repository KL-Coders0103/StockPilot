import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Batch } from './types';

export default function BatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/batches/${id}`);
        if (!cancelled) {
          setBatch(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load batch details'));
          setBatch(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleQuarantine = async () => {
    if (!batch) return;
    setBusy(true);
    try {
      await api.post(`/batches/${batch.id}/quarantine`);
      toast.success('Batch quarantined');
      setBatch({ ...batch, status: 'QUARANTINED' });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not quarantine batch'));
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="180px" />
      </div>
    );
  }

  if (error || !batch) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Batch Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load batch' : 'Batch not found'}
          description={error ?? 'No batch matches this ID.'}
        />
      </div>
    );
  }

  const badgeVariant =
    batch.status === 'ACTIVE' ? 'success' : batch.status === 'QUARANTINED' ? 'warning' : 'danger';

  return (
    <div className="sp-page">
      <PageHeader
        title={`Batch ${batch.batchNumber}`}
        subtitle={batch.productName || batch.productId}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate('stock')}>View Stock</Button>
            {batch.status === 'ACTIVE' && (
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>Quarantine Batch</Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Status" action={<Badge variant={badgeVariant} dot>{batch.status}</Badge>} />
          <CardBody className="text-sm">Quantity: <b>{batch.quantity}</b></CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Manufacturing Date" />
          <CardBody className="text-sm">
            {batch.manufacturingDate ? new Date(batch.manufacturingDate).toLocaleDateString() : '—'}
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Expiry Date" />
          <CardBody className="text-sm">
            {batch.expiryDate ? new Date(batch.expiryDate).toLocaleDateString() : '—'}
          </CardBody>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleQuarantine}
        title="Quarantine this batch?"
        description="Quarantined stock cannot be sold or transferred until cleared."
        confirmLabel="Quarantine"
        variant="danger"
        loading={busy}
      />
    </div>
  );
}
