import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import KPIWidget from '../../components/ui/KPIWidget';
import LineChart from '../../components/charts/LineChart';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface ReorderDetail {
  productId: string;
  productName: string;
  sku: string;
  onHandQty: number;
  reorderLevel: number;
  suggestedQty: number;
  avgDailySales: number;
  daysOfStockLeft: number;
  historyLabels?: string[];
  historyValues?: number[];
}

export default function ReorderDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<ReorderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/reports/reorder/${productId}`);
        if (!cancelled) {
          setData(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load reorder details'));
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (loading) return <div className="sp-page"><SkeletonLoader height="200px" /></div>;
  if (error || !data) {
    return (
      <div className="sp-page">
        <PageHeader title="Reorder Details" backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} />
        <ErrorState title={error ? 'Could not load reorder details' : 'Not found'} description={error ?? 'No reorder recommendation found for this product.'} />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader title={data.productName} subtitle={`SKU: ${data.sku}`} backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIWidget title="On Hand" value={data.onHandQty} />
        <KPIWidget title="Reorder Level" value={data.reorderLevel} />
        <KPIWidget title="Suggested Order" value={data.suggestedQty} />
        <KPIWidget title="Days of Stock Left" value={data.daysOfStockLeft} />
      </div>
      <Card padding="lg">
        <CardHeader title="Demand Trend" subtitle={`Avg daily sales: ${data.avgDailySales}`} />
        <CardBody>
          <LineChart labels={data.historyLabels ?? []} datasets={[{ label: 'Units sold', data: data.historyValues ?? [], color: '#ff6a00' }]} />
        </CardBody>
      </Card>
    </div>
  );
}
