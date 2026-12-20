import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function SubscriptionsPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Subscription & Billing"
        subtitle="Plan, billing cycle, invoices and payment method (US-SUB-01)"
      />
      <Card padding="lg">
        <CardHeader title="Current Subscription" action={<Badge variant="success">Active</Badge>} />
        <CardBody className="text-sm text-gray-600">
          Subscription plan, billing cycle, and recurring invoices will appear here.
        </CardBody>
      </Card>
    </div>
  );
}