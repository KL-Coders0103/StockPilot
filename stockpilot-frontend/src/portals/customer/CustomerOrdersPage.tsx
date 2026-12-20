// frontend/src/features/customerPortal/CustomerOrdersPage.tsx
import PageHeader from "../../components/ui/PageHeader";
import EmptyState from "../../components/UI/EmptyState";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";

export default function CustomerOrdersPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="My Orders"
        subtitle="View your own orders and invoices (US-CUSTP-01)"
      />
      <Card padding="lg">
        <CardHeader title="Order History" />
        <CardBody>
          <EmptyState
            title="No orders yet"
            description="Your purchases from this business will appear here once sales are recorded against your customer account."
          />
        </CardBody>
      </Card>
    </div>
  );
}
