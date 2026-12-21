import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import type { PurchaseReceipt } from './types';

interface ReceiptLineRow {
  productId: string;
  productName?: string;
  receivedQty: number;
}

export default function ReceiptDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [receipt, setReceipt] = useState<PurchaseReceipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/receipts/${id}`);
        if (!cancelled) {
          setReceipt(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load receipt'));
          setReceipt(null);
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

  if (error || !receipt) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Receipt Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load receipt' : 'Receipt not found'}
          description={error ?? 'No purchase receipt matches this ID.'}
        />
      </div>
    );
  }

  const columns: Column<ReceiptLineRow>[] = [
    { key: 'productName', header: 'Product', render: (l) => l.productName || l.productId },
    { key: 'receivedQty', header: 'Received Qty', align: 'right' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={`Receipt #${receipt.id.slice(0, 8)}`}
        subtitle={`PO: ${receipt.poId} · ${new Date(receipt.receivedAt).toLocaleString()}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
      />

      <Card padding="lg">
        <CardHeader title="Receipt Metadata" />
        <CardBody className="text-sm space-y-1">
          <div>Received By: {receipt.receivedBy || '—'}</div>
          <div>Notes: {receipt.notes || '—'}</div>
        </CardBody>
      </Card>

      <DataTable
        columns={columns}
        data={receipt.lines ?? []}
        rowKey={(l) => l.productId}
        emptyTitle="No receipt lines"
        emptyDescription="Items received against this PO will appear here."
      />
    </div>
  );
}

