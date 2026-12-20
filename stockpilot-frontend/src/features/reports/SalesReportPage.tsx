import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { useSalesReport } from "./useReports";

export default function SalesReportPage() {
  const { data, loading, error, refetch } = useSalesReport();

  if (!loading && error) {
    return (
      <div className="sp-page">
        <PageHeader title="Sales Analytics" subtitle="US-AN-02" />
        <EmptyState
          title="Could not load sales report"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title="Sales Analytics"
        subtitle="Sales totals and order counts (US-AN-02)"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Total Sales" />
          <CardBody className="text-2xl font-bold">
            ₹{Number(data?.totalSales ?? 0).toFixed(2)}
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Total Orders" />
          <CardBody className="text-2xl font-bold">
            {data?.totalOrders ?? 0}
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Average Order Value" />
          <CardBody className="text-2xl font-bold">
            ₹{Number(data?.averageOrderValue ?? 0).toFixed(2)}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
