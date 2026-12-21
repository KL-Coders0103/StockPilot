import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KPIWidget from '../../components/ui/KPIWidget';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import StockIndicator from '../../components/ui/StockIndicator';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface ReorderItem {
  productId: string;
  productName: string;
  sku: string;
  onHandQty: number;
  reorderLevel: number;
  suggestedQty: number;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
}

export default function ReorderReportPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ReorderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/reorder');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load reorder recommendations'));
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

  const highCount = items.filter((i) => i.urgency === 'HIGH').length;
  const totalUnits = items.reduce((s, i) => s + Number(i.suggestedQty ?? 0), 0);

  const columns: Column<ReorderItem>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'stock', header: 'Stock Status', render: (i) => <StockIndicator onHandQty={i.onHandQty} reorderLevel={i.reorderLevel} /> },
    { key: 'suggestedQty', header: 'Suggested Qty', align: 'right' },
    {
      key: 'urgency',
      header: 'Urgency',
      render: (i) => (
        <Badge variant={i.urgency === 'HIGH' ? 'danger' : i.urgency === 'MEDIUM' ? 'warning' : 'info'}>{i.urgency}</Badge>
      ),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Reorder Recommendations" subtitle="Products nearing or below reorder threshold" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPIWidget title="Items to Reorder" value={items.length} />
        <KPIWidget title="High Urgency" value={highCount} deltaVariant="danger" />
        <KPIWidget title="Total Suggested Units" value={totalUnits} />
      </div>
      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <DataTable columns={columns} data={items} rowKey={(i) => i.productId} loading={loading} onRowClick={(i) => navigate(i.productId)} emptyTitle="No reorders needed" emptyDescription="Products requiring replenishment will appear here." />
      )}
    </div>
  );
}
