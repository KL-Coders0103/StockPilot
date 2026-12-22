import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Stepper from '../../components/ui/Stepper';
import DataTable, { type Column } from '../../components/ui/DataTable';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { StockCount, StockCountLine } from './types';

const COUNT_STEPS = [{ label: 'Draft' }, { label: 'Submitted' }, { label: 'Reconciled' }];

function stepIndexFor(status: StockCount['status']): number {
  if (status === 'RECONCILED') return 2;
  if (status === 'SUBMITTED') return 1;
  return 0;
}

export default function StockCountDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const [count, setCount] = useState<StockCount | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/inventory/stock-counts/${id}`);
        if (!cancelled) {
          setCount(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load stock count'));
          setCount(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSubmit = async () => {
    if (!count) return;
    setSubmitting(true);
    try {
      await api.post(`/inventory/stock-counts/${count.id}/submit`);
      toast.success('Stock count submitted');
      setCount({ ...count, status: 'SUBMITTED' });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not submit stock count'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (error || !count) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Stock Count"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load stock count' : 'Stock count not found'}
          description={error ?? 'No stock count matches this ID.'}
        />
      </div>
    );
  }

  const columns: Column<StockCountLine>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'systemQty', header: 'System Qty', align: 'right' },
    { key: 'countedQty', header: 'Counted Qty', align: 'right' },
    {
      key: 'difference',
      header: 'Variance',
      align: 'right',
      render: (l) => (
        <Badge variant={l.difference === 0 ? 'success' : l.difference > 0 ? 'info' : 'danger'}>
          {l.difference > 0 ? `+${l.difference}` : l.difference}
        </Badge>
      ),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={`Stock Count #${count.id.slice(0, 8)}`}
        subtitle={`${count.branchName || count.branchId} · ${new Date(count.createdAt).toLocaleString()}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          count.status === 'DRAFT' ? (
            <Button onClick={handleSubmit} loading={submitting}>Submit Count</Button>
          ) : (
            <Badge variant={count.status === 'RECONCILED' ? 'success' : 'info'}>{count.status}</Badge>
          )
        }
      />

      <Card padding="md">
        <CardBody>
          <Stepper steps={COUNT_STEPS} currentStep={stepIndexFor(count.status)} />
        </CardBody>
      </Card>

      <DataTable
        columns={columns}
        data={count.lines ?? []}
        rowKey={(l) => l.productId}
        emptyTitle="No count lines"
        emptyDescription="Products counted in this session will appear here."
      />
    </div>
  );
}
