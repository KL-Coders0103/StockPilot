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

interface SaleReturnLine {
  productId: string;
  productName?: string;
  quantity: number;
  unitPrice: number;
}

interface SaleReturnDetail {
  id: string;
  invoiceNumber?: string;
  customerName?: string;
  status: string;
  reason?: string;
  refundAmount: number;
  currencyCode?: string;
  createdAt: string;
  lines?: SaleReturnLine[];
}

export default function SaleReturnDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<SaleReturnDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/sales-returns/${id}`);
        if (!cancelled) {
          setData(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load sale return'));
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
          title="Sale Return"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load sale return' : 'Sale return not found'}
          description={error ?? 'No sale return matches this ID.'}
        />
      </div>
    );
  }

  const columns: Column<SaleReturnLine>[] = [
    { key: 'productName', header: 'Product', render: (l) => l.productName || l.productId },
    { key: 'quantity', header: 'Qty', align: 'right' },
    { key: 'unitPrice', header: 'Unit Price', align: 'right', render: (l) => <MoneyDisplay amount={l.unitPrice} currencyCode={data.currencyCode} /> },
    { key: 'total', header: 'Refund', align: 'right', render: (l) => <MoneyDisplay amount={l.quantity * l.unitPrice} currencyCode={data.currencyCode} /> },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={`Sale Return #${data.id.slice(0, 8)}`}
        subtitle={`${data.customerName || 'Walk-in'} · ${new Date(data.createdAt).toLocaleString()}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Badge variant="info">{data.status}</Badge>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg"><CardHeader title="Original Invoice" /><CardBody className="text-sm">{data.invoiceNumber || '—'}</CardBody></Card>
        <Card padding="lg"><CardHeader title="Total Refund" /><CardBody className="text-xl font-bold"><MoneyDisplay amount={data.refundAmount} currencyCode={data.currencyCode} /></CardBody></Card>
        <Card padding="lg"><CardHeader title="Reason" /><CardBody className="text-sm">{data.reason || '—'}</CardBody></Card>
      </div>

      <DataTable columns={columns} data={data.lines ?? []} rowKey={(l) => l.productId} emptyTitle="No return items" emptyDescription="Returned sale line items will appear here." />
    </div>
  );
}
