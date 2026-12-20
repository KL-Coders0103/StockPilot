import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable, { type Column } from '../../components/ui/DataTable';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { useSaleDetail } from './useSaleDetail';
import SaleReturnModal from './SaleReturnModal';
import type { SaleLine, SalePayment } from './types';

export default function SaleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { sale, loading, error } = useSaleDetail(id);
  const [returnOpen, setReturnOpen] = useState(false);

  if (loading) {
    return (
      <div className="p-6">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (error || !sale) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Sale Details"
          backButton={
            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Back
            </Button>
          }
        />
        <p className="text-red-600 text-sm">{error || 'Sale not found'}</p>
      </div>
    );
  }

  const lineColumns: Column<SaleLine>[] = [
    { key: 'productName', header: 'Product', render: (l) => l.productName || l.productId },
    { key: 'sku', header: 'SKU', render: (l) => l.sku || '—' },
    { key: 'quantity', header: 'Qty', align: 'right' },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      align: 'right',
      render: (l) => <MoneyDisplay amount={l.unitPrice} currencyCode={sale.currencyCode} />,
    },
    {
      key: 'lineTotal',
      header: 'Total',
      align: 'right',
      render: (l) => (
        <MoneyDisplay
          amount={l.lineTotal ?? l.quantity * l.unitPrice}
          currencyCode={sale.currencyCode}
        />
      ),
    },
  ];

  const paymentColumns: Column<SalePayment>[] = [
    {
      key: 'method',
      header: 'Method',
      render: (p) => <Badge variant="info">{p.method.replace('_', ' ')}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p) => (
        <Badge
          variant={
            p.status === 'PAID'
              ? 'success'
              : p.status === 'FAILED'
              ? 'danger'
              : p.status === 'REFUNDED'
              ? 'neutral'
              : 'warning'
          }
          dot
        >
          {p.status}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (p) => <MoneyDisplay amount={p.amount} currencyCode={p.currencyCode ?? sale.currencyCode} fxRate={p.fxRate} />,
    },
    {
      key: 'paidAt',
      header: 'Paid At',
      render: (p) => (p.paidAt ? new Date(p.paidAt).toLocaleString() : '—'),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={`Invoice ${sale.invoiceNumber}`}
        subtitle={`Date: ${new Date(sale.createdAt).toLocaleString()}`}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => window.print()}>
              Print Invoice
            </Button>
            <Button variant="danger" onClick={() => setReturnOpen(true)}>
              Return Items
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card padding="lg">
          <CardHeader title="Customer" />
          <CardBody className="text-sm">{sale.customerName || 'Walk-in'}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Branch" />
          <CardBody className="text-sm">{sale.branchName || '—'}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Cashier" />
          <CardBody className="text-sm">{sale.cashierName || '—'}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader
            title="Payment Status"
            action={
              <Badge variant={sale.paymentStatus === 'PAID' ? 'success' : 'warning'} dot>
                {sale.paymentStatus}
              </Badge>
            }
          />
          <CardBody className="text-sm">
            Method: {sale.paymentMethod.replace('_', ' ')}
          </CardBody>
        </Card>
      </div>

      <Card padding="lg" className="mb-6">
        <CardHeader title="Items" />
        <CardBody>
          <DataTable
            columns={lineColumns}
            data={sale.lines ?? []}
            rowKey={(l) => l.id ?? l.productId}
            emptyTitle="No line items"
          />
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <CardHeader title="Payment Summary" />
          <CardBody className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <MoneyDisplay amount={sale.subtotal} currencyCode={sale.currencyCode} />
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <MoneyDisplay amount={sale.discount} currencyCode={sale.currencyCode} />
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <MoneyDisplay amount={sale.tax} currencyCode={sale.currencyCode} />
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t">
              <span>Total</span>
              <MoneyDisplay amount={sale.total} currencyCode={sale.currencyCode} fxRate={sale.fxRate} />
            </div>
          </CardBody>
        </Card>

        <Card padding="lg">
          <CardHeader title="Payments" />
          <CardBody>
            <DataTable
              columns={paymentColumns}
              data={sale.payments ?? []}
              rowKey={(p) => p.id}
              emptyTitle="No payment records"
            />
          </CardBody>
        </Card>
      </div>

      {returnOpen && (
        <SaleReturnModal
          open={returnOpen}
          onClose={() => setReturnOpen(false)}
          sale={sale}
          onSaved={() => navigate('/owner/sales-returns')}
        />
      )}
    </div>
  );
}