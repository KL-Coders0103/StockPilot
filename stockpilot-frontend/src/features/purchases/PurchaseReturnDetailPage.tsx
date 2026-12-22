import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable, { type Column } from '../../components/ui/DataTable';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface PurchaseReturnLine {
  productId: string;
  productName?: string;
  quantity: number;
  unitPrice: number;
}

interface PurchaseReturnDetail {
  id: string;
  poNumber?: string;
  supplierName?: string;
  status: string;
  reason?: string;
  totalAmount: number;
  currencyCode?: string;
  createdAt: string;
  lines?: PurchaseReturnLine[];
}

export default function PurchaseReturnDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<PurchaseReturnDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/purchase-returns/${id}`);
        if (!cancelled) {
          setData(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load purchase return'));
          setData(null);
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

  if (error || !data) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Purchase Return"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load purchase return' : 'Purchase return not found'}
          description={error ?? 'No purchase return matches this ID.'}
        />
      </div>
    );
  }

  const columns: Column<PurchaseReturnLine>[] = [
    { key: 'productName', header: 'Product', render: (l) => l.productName || l.productId },
    { key: 'quantity', header: 'Qty', align: 'right' },
    { key: 'unitPrice', header: 'Unit Price', align: 'right', render: (l) => <MoneyDisplay amount={l.unitPrice} currencyCode={data.currencyCode} /> },
    { key: 'total', header: 'Amount', align: 'right', render: (l) => <MoneyDisplay amount={l.quantity * l.unitPrice} currencyCode={data.currencyCode} /> },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={`Purchase Return #${data.id.slice(0, 8)}`}
        subtitle={`${data.supplierName || 'Supplier'} · ${new Date(data.createdAt).toLocaleString()}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Badge variant="warning">{data.status}</Badge>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg"><CardHeader title="Reference PO" /><CardBody className="text-sm">{data.poNumber || '—'}</CardBody></Card>
        <Card padding="lg"><CardHeader title="Total Refund" /><CardBody className="text-xl font-bold"><MoneyDisplay amount={data.totalAmount} currencyCode={data.currencyCode} /></CardBody></Card>
        <Card padding="lg"><CardHeader title="Reason" /><CardBody className="text-sm">{data.reason || '—'}</CardBody></Card>
      </div>

      <DataTable columns={columns} data={data.lines ?? []} rowKey={(l) => l.productId} emptyTitle="No return items" emptyDescription="Returned line items will appear here." />
    </div>
  );
}
