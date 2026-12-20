import { useEffect, useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { api } from "../../services/api";

interface PortalProfile {
  name: string;
  email: string;
  status: string;
  businessId: string;
  supplierId?: string;
}

export default function SupplierPortalDashboard() {
  const [profile, setProfile] = useState<PortalProfile | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .get("/supplier-portal/me")
      .then((res) => {
        if (!cancelled) setProfile(res.data?.data ?? res.data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="sp-page">
      <PageHeader title="Supplier Dashboard" subtitle="US-SUPP-01" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md">
          <CardHeader title="Portal Profile" />
          <CardBody>
            <Badge variant="success" dot>
              {profile?.status ?? "ACTIVE"}
            </Badge>
            <p className="text-sm font-semibold mt-2">
              {profile?.name ?? "Supplier"}
            </p>
            <p className="text-xs text-gray-500">{profile?.email ?? "—"}</p>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Assigned POs" />
          <CardBody>
            <div className="text-3xl font-bold">0</div>
            <p className="text-xs text-gray-500">No PO table yet in DB</p>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Invoices" />
          <CardBody>
            <div className="text-3xl font-bold">0</div>
            <p className="text-xs text-gray-500">No invoice table yet in DB</p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
