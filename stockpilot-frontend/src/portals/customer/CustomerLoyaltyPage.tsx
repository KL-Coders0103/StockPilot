// frontend/src/features/customerPortal/CustomerLoyaltyPage.tsx
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function CustomerLoyaltyPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Loyalty Points"
        subtitle="View and redeem your loyalty balance (US-CUSTP-02)"
      />
      <Card padding="lg">
        <CardHeader
          title="Loyalty Balance"
          action={<Badge variant="warning">0 pts</Badge>}
        />
        <CardBody className="space-y-2 text-sm text-gray-600">
          <p>Points earned on purchases and redemptions will appear here.</p>
          <p>
            Redemption is validated server-side against business loyalty rules.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
