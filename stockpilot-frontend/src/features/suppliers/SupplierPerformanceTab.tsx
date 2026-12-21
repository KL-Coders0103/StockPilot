import { useEffect, useState } from 'react';
import KPIWidget from '../../components/ui/KPIWidget';
import ProgressBar from '../../components/ui/ProgressBar';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierPerformance {
  onTimeRate?: number;
  fulfillmentRate?: number;
  avgLeadTimeDays?: number;
  totalOrders?: number;
}

export default function SupplierPerformanceTab({ supplierId }: { supplierId: string }) {
  const [metrics, setMetrics] = useState<SupplierPerformance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/suppliers/${supplierId}/performance`);
        if (!cancelled) {
          setMetrics(res.data?.data ?? res.data ?? {});
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load performance metrics'));
          setMetrics(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [supplierId]);

  if (loading) return <SkeletonLoader height="140px" />;
  if (error) return <ErrorState description={error} />;

  const onTime = metrics?.onTimeRate ?? 0;
  const fulfillment = metrics?.fulfillmentRate ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIWidget title="Total Orders" value={metrics?.totalOrders ?? 0} />
        <KPIWidget title="Avg Lead Time" value={`${metrics?.avgLeadTimeDays ?? 0}d`} />
        <KPIWidget title="On-time Delivery" value={`${Math.round(onTime)}%`} />
        <KPIWidget title="Fulfillment Rate" value={`${Math.round(fulfillment)}%`} />
      </div>
      <div className="space-y-3 pt-2">
        <ProgressBar
          label="On-time delivery reliability"
          value={onTime}
          variant={onTime >= 90 ? 'success' : onTime >= 70 ? 'warning' : 'danger'}
        />
        <ProgressBar
          label="Order fulfillment completeness"
          value={fulfillment}
          variant={fulfillment >= 90 ? 'success' : fulfillment >= 70 ? 'warning' : 'danger'}
        />
      </div>
    </div>
  );
}

