import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export default function IntegrationsPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Accounting Integrations"
        subtitle="Export sales, purchases, payments and expenses (US-ACC-01)"
      />
      <Card padding="lg">
        <CardHeader title="Accounting Provider" />
        <CardBody className="text-sm text-gray-600 space-y-3">
          <p>Configure your accounting integration and chart-of-accounts mapping.</p>
          <Button variant="secondary">Configure Integration</Button>
        </CardBody>
      </Card>
    </div>
  );
}