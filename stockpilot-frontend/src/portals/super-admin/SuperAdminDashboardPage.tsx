import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';

export default function SuperAdminDashboardPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Platform Admin Dashboard"
        subtitle="Businesses, subscriptions, billing and platform analytics"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Businesses" />
          <CardBody className="text-sm text-gray-600">Manage tenant workspaces</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Billing Health" />
          <CardBody className="text-sm text-gray-600">US-AN-04 subscription billing health</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Integrations" />
          <CardBody className="text-sm text-gray-600">Payment, GST, accounting, AI providers</CardBody>
        </Card>
      </div>
    </div>
  );
}