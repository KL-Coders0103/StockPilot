import { ShoppingCart, Receipt, IndianRupee, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KPIWidget from '../../components/ui/KPIWidget';
import Button from '../../components/ui/Button';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { useSales } from './useSales';
import type { Sale } from './types';

export default function PosDashboardPage() {
  const { sales, loading } = useSales({ page: 0, size: 10 });

  const today = new Date().toISOString().slice(0, 10);
  const todaySales = sales.filter((s) => s.createdAt.slice(0, 10) === today);
  const todayRevenue = todaySales.reduce((sum, s) => sum + Number(s.total ?? 0), 0);
  const paidCount = sales.filter((s) => s.paymentStatus === 'PAID').length;
  const pendingCount = sales.filter((s) => s.paymentStatus === 'PENDING').length;

  const columns: Column<Sale>[] = [
    { key: 'invoiceNumber', header: 'Invoice' },
    { key: 'customerName', header: 'Customer', render: (s) => s.customerName || 'Walk-in' },
    { key: 'total', header: 'Total', align: 'right', render: (s) => <MoneyDisplay amount={s.total} currencyCode={s.currencyCode} /> },
    {
      key: 'paymentStatus',
      header: 'Status',
      render: (s) => <Badge variant={s.paymentStatus === 'PAID' ? 'success' : 'warning'}>{s.paymentStatus}</Badge>,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="POS Dashboard"
        subtitle="Quick checkout and today's register summary"
        actions={
          <Link to="new-sale">
            <Button size="lg"><ShoppingCart size={18} />New Sale</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIWidget title="Today's Revenue" value={<MoneyDisplay amount={todayRevenue} />} icon={<IndianRupee size={18} />} />
        <KPIWidget title="Today's Orders" value={todaySales.length} icon={<Receipt size={18} />} />
        <KPIWidget title="Paid Sales" value={paidCount} deltaVariant="success" icon={<ShoppingCart size={18} />} />
        <KPIWidget title="Pending Payments" value={pendingCount} deltaVariant={pendingCount > 0 ? 'warning' : 'neutral'} icon={<RotateCcw size={18} />} />
      </div>

      <DataTable columns={columns} data={sales} rowKey={(s) => s.id} loading={loading} emptyTitle="No sales yet" emptyDescription="Recent register sales will appear here." />
    </div>
  );
}
