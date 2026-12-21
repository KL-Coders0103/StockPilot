import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import KPIWidget from '../../components/ui/KPIWidget';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface RiskDetail {
  productId: string;
  productName: string;
  sku: string;
  riskType: string;
  riskScore: number;
  estimatedLoss: number;
  recommendation?: string;
}

export default function RiskDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<RiskDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/reports/risk/${productId}`);
        if (!cancelled) {
          setData(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load risk details'));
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

  if (loading) return <div className="sp-page"><SkeletonLoader height="180px" /></div>;
  if (error || !data) {
    return (
      <div className="sp-page">
        <PageHeader title="Inventory Risk Details" backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} />
        <ErrorState title={error ? 'Could not load risk details' : 'Not found'} description={error ?? 'No risk record found for this product.'} />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader title={data.productName} subtitle={`SKU: ${data.sku}`} backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} actions={<Badge variant="danger">{data.riskType}</Badge>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <KPIWidget title="Risk Score" value={`${data.riskScore} / 100`} />
        <KPIWidget title="Estimated Exposure" value={`₹${Number(data.estimatedLoss ?? 0).toFixed(2)}`} />
      </div>
      <Card padding="lg">
        <CardHeader title="Risk Severity" />
        <CardBody className="space-y-4">
          <ProgressBar value={data.riskScore} label={data.riskType} variant={data.riskScore >= 75 ? 'danger' : data.riskScore >= 45 ? 'warning' : 'success'} />
          <p className="text-sm text-(--color-text-muted)">
            {data.recommendation || 'Review stock levels, upcoming expiry batches and recent sales velocity.'}
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
