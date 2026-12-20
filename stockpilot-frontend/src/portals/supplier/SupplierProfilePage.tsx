import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function SupplierProfilePage() {
  return (
    <div className="sp-page">
      <PageHeader title="Supplier Profile" subtitle="Manage your profile (US-SUPP-03)" />
      <Card padding="lg">
        <CardHeader title="Profile" action={<Badge variant="success">Active</Badge>} />
        <CardBody className="text-sm text-gray-600">
          Profile updates are scoped to your supplier account.
        </CardBody>
      </Card>
    </div>
  );
}