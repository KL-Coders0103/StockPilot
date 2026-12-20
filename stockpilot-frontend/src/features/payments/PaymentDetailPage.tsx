import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { usePaymentDetail } from './usePayments';

export default function PaymentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { payment, loading, error } = usePaymentDetail(id);

  if (loading) {
    return (
      <div className="p-6">
        <SkeletonLoader height="160px" />
      </div>
    );
  }

  if (error || !payment) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Payment Details"
          backButton={
            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Back
            </Button>
          }
        />
        <p className="text-red-600 text-sm">{error || 'Payment not found'}</p>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title="Payment Details"
        subtitle={`Payment ID: ${payment.id.slice(0, 8)}`}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="lg">
          <CardHeader
            title="Transaction"
            action={
              <Badge
                variant={payment.status === 'PAID' ? 'success' : payment.status === 'FAILED' ? 'danger' : 'warning'}
                dot
              >
                {payment.status}
              </Badge>
            }
          />
          <CardBody className="space-y-2 text-sm">
            <div>Method: {payment.method.replace('_', ' ')}</div>
            <div>Provider: {payment.provider || '—'}</div>
            <div>Provider Event: {payment.providerEventId || '—'}</div>
            <div>
              Amount:{' '}
              <MoneyDisplay
                amount={payment.amount}
                currencyCode={payment.currencyCode}
                fxRate={payment.fxRate}
              />
            </div>
            <div>
              Paid At:{' '}
              {payment.paidAt ? new Date(payment.paidAt).toLocaleString() : '—'}
            </div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Reference" />
          <CardBody className="space-y-2 text-sm">
            <div>Invoice: {payment.invoiceNumber || '—'}</div>
            <div>Sale ID: {payment.saleId || '—'}</div>
            <div>Created: {new Date(payment.createdAt).toLocaleString()}</div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}