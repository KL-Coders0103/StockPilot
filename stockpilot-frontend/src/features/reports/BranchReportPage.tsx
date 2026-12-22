import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import KPIWidget from '../../components/ui/KPIWidget';
import DataTable, { type Column } from '../../components/ui/DataTable';
import BarChart from '../../components/charts/BarChart';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface BranchReportRow {
  branchId: string;
  branchName: string;
  revenue: number;
  orders: number;
  expenses: number;
}

export default function BranchReportPage() {
  const [rows, setRows] = useState<BranchReportRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/reports/branch');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load branch analytics'));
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

  const totalRevenue = rows.reduce((s, r) => s + Number(r.revenue ?? 0), 0);
  const totalOrders = rows.reduce((s, r) => s + Number(r.orders ?? 0), 0);
  const totalExpenses = rows.reduce((s, r) => s + Number(r.expenses ?? 0), 0);

  const columns: Column<BranchReportRow>[] = [
    { key: 'branchName', header: 'Branch' },
    { key: 'orders', header: 'Orders', align: 'right' },
    { key: 'revenue', header: 'Revenue', align: 'right', render: (r) => <MoneyDisplay amount={r.revenue} /> },
    { key: 'expenses', header: 'Expenses', align: 'right', render: (r) => <MoneyDisplay amount={r.expenses} /> },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Branch Analytics" subtitle="Performance comparison across locations" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPIWidget title="Total Revenue" value={<MoneyDisplay amount={totalRevenue} />} />
        <KPIWidget title="Total Orders" value={totalOrders} />
        <KPIWidget title="Total Expenses" value={<MoneyDisplay amount={totalExpenses} />} />
      </div>
      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <>
          <Card padding="lg">
            <CardHeader title="Revenue by Branch" />
            <CardBody>
              <BarChart
                labels={rows.map((r) => r.branchName)}
                datasets={[
                  { label: 'Revenue', data: rows.map((r) => r.revenue), color: '#ff6a00' },
                  { label: 'Expenses', data: rows.map((r) => r.expenses), color: '#2563eb' },
                ]}
              />
            </CardBody>
          </Card>
          <DataTable columns={columns} data={rows} rowKey={(r) => r.branchId} loading={loading} emptyTitle="No branch data" emptyDescription="Branch-level revenue and expense data will appear here." />
        </>
      )}
    </div>
  );
}
