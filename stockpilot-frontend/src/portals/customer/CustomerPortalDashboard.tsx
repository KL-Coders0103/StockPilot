// frontend/src/features/customerPortal/CustomerPortalDashboard.tsx
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { useAuthStore } from "../../store/authStore";

export default function CustomerPortalDashboard() {
  const { userId, businessId } = useAuthStore();

  return (
    <div className="sp-page">
      <PageHeader
        title="Customer Dashboard"
        subtitle="View your orders, invoices, and loyalty points (US-CUSTP-01, US-CUSTP-02)"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md">
          <CardHeader title="Account Status" />
          <CardBody>
            <Badge variant="success" dot>
              Active Customer
            </Badge>
            <p className="text-xs text-gray-500 mt-2">
              Business ID: {businessId ?? "—"}
              <br />
              Customer: {userId ?? "—"}
            </p>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="My Orders" />
          <CardBody>
            <div className="text-3xl font-bold">0</div>
            <p className="text-xs text-gray-500 mt-1">
              Orders linked to your customer profile will appear under Orders.
            </p>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Loyalty Points" />
          <CardBody>
            <div className="text-3xl font-bold text-orange-600">0</div>
            <p className="text-xs text-gray-500 mt-1">
              View balance and redemption history in Loyalty.
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
