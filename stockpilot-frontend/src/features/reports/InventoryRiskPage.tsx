import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KPIWidget from '../../components/ui/KPIWidget';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface RiskItem {
  productId: string;
  productName: string;
  sku: string;
  riskType: 'EXPIRY' | 'SLOW_MOVING' | 'OVERSTOCK' | 'STOCKOUT';
  riskScore: number;
  estimatedLoss: number;
}

export default function InventoryRiskPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<RiskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/risk');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load inventory risk report'));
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

  const critical = items.filter((i) => i.riskScore >= 75).length;

  const columns: Column<RiskItem>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'riskType', header: 'Risk Type', render: (i) => <Badge variant="warning">{i.riskType}</Badge> },
    {
      key: 'riskScore',
      header: 'Score',
      render: (i) => (
        <div className="min-w-28">
          <ProgressBar value={i.riskScore} variant={i.riskScore >= 75 ? 'danger' : i.riskScore >= 45 ? 'warning' : 'success'} />
        </div>
      ),
    },
    { key: 'estimatedLoss', header: 'Est. Exposure', align: 'right', render: (i) => `₹${Number(i.estimatedLoss ?? 0).toFixed(2)}` },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Inventory Risk" subtitle="Expiry, dead-stock, overstock and stockout risk scoring" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPIWidget title="Flagged Products" value={items.length} />
        <KPIWidget title="Critical Risk (75+)" value={critical} deltaVariant="danger" />
        <KPIWidget title="Total Exposure" value={`₹${items.reduce((s, i) => s + Number(i.estimatedLoss ?? 0), 0).toFixed(2)}`} />
      </div>
      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <DataTable columns={columns} data={items} rowKey={(i) => i.productId} loading={loading} onRowClick={(i) => navigate(i.productId)} emptyTitle="No risks flagged" emptyDescription="Inventory risk alerts will appear here when detected." />
      )}
    </div>
  );
}
