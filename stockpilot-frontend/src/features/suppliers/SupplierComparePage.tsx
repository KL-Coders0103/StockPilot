import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import DataTable, { type Column } from '../../components/ui/DataTable';
import BarChart from '../../components/charts/BarChart';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierComparisonRow {
  supplierId: string;
  supplierName: string;
  avgLeadTimeDays: number;
  onTimeRate: number;
  totalOrders: number;
  avgUnitCost: number;
}

export default function SupplierComparePage() {
  const [rows, setRows] = useState<SupplierComparisonRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/suppliers/compare');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load supplier comparison'));
          setRows([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const columns: Column<SupplierComparisonRow>[] = [
    { key: 'supplierName', header: 'Supplier' },
    { key: 'totalOrders', header: 'Orders', align: 'right' },
    { key: 'avgLeadTimeDays', header: 'Avg Lead Time (d)', align: 'right' },
    { key: 'onTimeRate', header: 'On-time %', align: 'right', render: (r) => `${r.onTimeRate}%` },
    { key: 'avgUnitCost', header: 'Avg Cost', align: 'right', render: (r) => `₹${Number(r.avgUnitCost ?? 0).toFixed(2)}` },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Supplier Comparison" subtitle="Compare delivery reliability, lead times and order volume" />

      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <>
          <Card padding="lg">
            <CardHeader title="On-time Delivery Rate (%)" />
            <CardBody>
              <BarChart
                labels={rows.map((r) => r.supplierName)}
                datasets={[{ label: 'On-time %', data: rows.map((r) => r.onTimeRate), color: '#ff6a00' }]}
              />
            </CardBody>
          </Card>
          <DataTable
            columns={columns}
            data={rows}
            rowKey={(r) => r.supplierId}
            loading={loading}
            emptyTitle="No supplier metrics available"
            emptyDescription="Supplier comparison metrics will appear once orders are fulfilled."
          />
        </>
      )}
    </div>
  );
}
