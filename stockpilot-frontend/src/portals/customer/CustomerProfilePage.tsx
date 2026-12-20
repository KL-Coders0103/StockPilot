// frontend/src/features/customerPortal/CustomerProfilePage.tsx
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function CustomerProfilePage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="My Profile"
        subtitle="Update your contact details and notification preferences (US-CUSTP-03)"
      />
      <Card padding="lg">
        <CardHeader
          title="Profile"
          action={<Badge variant="success">Active</Badge>}
        />
        <CardBody className="space-y-2 text-sm text-gray-600">
          <p>Profile updates are scoped to your own customer record.</p>
        </CardBody>
      </Card>
    </div>
  );
}
