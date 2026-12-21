import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import KPIWidget from '../../components/ui/KPIWidget';
import DataTable, { type Column } from '../../components/ui/DataTable';
import PieChart from '../../components/charts/PieChart';
import DateRangePicker from '../../components/ui/DateRangePicker';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface ExpenseCategoryRow {
  category: string;
  count: number;
  totalAmount: number;
}

export default function ExpenseReportPage() {
  const [range, setRange] = useState({ from: '', to: '' });
  const [rows, setRows] = useState<ExpenseCategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams();
        if (range.from) params.set('from', range.from);
        if (range.to) params.set('to', range.to);
        const res = await api.get(`/reports/expenses?${params.toString()}`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load expense analysis'));
          setRows([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [range.from, range.to]);

  const totalSpend = rows.reduce((s, r) => s + Number(r.totalAmount ?? 0), 0);
  const totalCount = rows.reduce((s, r) => s + Number(r.count ?? 0), 0);

  const columns: Column<ExpenseCategoryRow>[] = [
    { key: 'category', header: 'Category' },
    { key: 'count', header: 'Entries', align: 'right' },
    { key: 'totalAmount', header: 'Total', align: 'right', render: (r) => <MoneyDisplay amount={r.totalAmount} /> },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Expense Analysis" subtitle="Breakdown of operating expenses by category" />
      <Card padding="md"><DateRangePicker from={range.from} to={range.to} onChange={setRange} /></Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPIWidget title="Total Spend" value={<MoneyDisplay amount={totalSpend} />} />
        <KPIWidget title="Total Entries" value={totalCount} />
        <KPIWidget title="Categories" value={rows.length} />
      </div>
      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <>
          <Card padding="lg">
            <CardHeader title="Spend Distribution" />
            <CardBody>
              <PieChart labels={rows.map((r) => r.category)} datasets={[{ label: 'Spend', data: rows.map((r) => r.totalAmount) }]} />
            </CardBody>
          </Card>
          <DataTable columns={columns} data={rows} rowKey={(r) => r.category} loading={loading} emptyTitle="No expense data" emptyDescription="Expense totals by category will appear here." />
        </>
      )}
    </div>
  );
}
