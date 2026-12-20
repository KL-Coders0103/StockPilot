import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { useProducts } from "../products/useProducts";
import { useBranches } from "../businesses/useBranches";
import { usePurchases } from "../purchases/usePurchases";

export default function DashboardPage() {
  const { products } = useProducts({ page: 0, size: 100, search: "" });
  const { branches } = useBranches();
  const { orders } = usePurchases({ page: 0, size: 10 });

  const lowStock = products.filter(
    (p) => (p.onHandQty ?? 0) <= (p.reorderLevel ?? 0),
  ).length;
  const pendingPOs = orders.filter(
    (o) => o.status === "SUBMITTED" || o.status === "PARTIALLY_RECEIVED",
  ).length;

  return (
    <div className="sp-page">
      <PageHeader title="Dashboard" subtitle="Business overview (US-AN-01)" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card padding="md">
          <CardHeader title="Products" />
          <CardBody>
            <div className="text-3xl font-bold">{products.length}</div>
            <Badge variant="info" className="mt-2">
              Catalogue
            </Badge>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Low Stock" />
          <CardBody>
            <div className="text-3xl font-bold text-red-600">{lowStock}</div>
            <Badge variant="warning" className="mt-2">
              Reorder needed
            </Badge>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Branches" />
          <CardBody>
            <div className="text-3xl font-bold">{branches.length}</div>
            <Badge variant="success" className="mt-2">
              Locations
            </Badge>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Pending POs" />
          <CardBody>
            <div className="text-3xl font-bold text-orange-600">
              {pendingPOs}
            </div>
            <Badge variant="warning" className="mt-2">
              Purchases
            </Badge>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
