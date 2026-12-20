import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';

export default function AdminSubscriptionsPage() {
  return (
    <div className="sp-page">
      <PageHeader title="Subscriptions" subtitle="Manage plans and subscriptions (US-SUB-01)" />
      <Card padding="lg">
        <CardHeader title="Subscriptions" />
        <CardBody className="text-sm text-gray-600">
          Plan, business, status, billing cycle and current period will appear here.
        </CardBody>
      </Card>
    </div>
  );
}