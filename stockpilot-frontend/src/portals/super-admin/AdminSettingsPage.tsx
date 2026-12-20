import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";

export default function AdminSettingsPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Admin SettingsPage"
        subtitle="AdminSettingsPage  (US-SUB-01)"
      />
      <Card padding="lg">
        <CardHeader title="Admin SettingsPage" />
        <CardBody className="text-sm text-gray-600">
          Plan, business, status, billing cycle and current period will appear
          here.
        </CardBody>
      </Card>
    </div>
  );
}
