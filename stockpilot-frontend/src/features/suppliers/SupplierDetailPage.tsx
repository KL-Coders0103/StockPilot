import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Tabs from '../../components/ui/Tabs';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import SupplierPurchasesTab from './SupplierPurchasesTab';
import SupplierPaymentsTab from './SupplierPaymentsTab';
import SupplierProductsTab from './SupplierProductsTab';
import SupplierPerformanceTab from './SupplierPerformanceTab';

interface SupplierDetail {
  id: string;
  name: string;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  gstin?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  portalInvited?: boolean;
}

function resolveTab(pathname: string): string {
  if (pathname.endsWith('/payments')) return 'payments';
  if (pathname.endsWith('/products')) return 'products';
  if (pathname.endsWith('/performance')) return 'performance';
  return 'purchases';
}

export default function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [supplier, setSupplier] = useState<SupplierDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<string>(() => resolveTab(location.pathname));
  const [inviteOpen, setInviteOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/suppliers/${id}`);
        if (!cancelled) setSupplier(res.data?.data ?? res.data ?? null);
      } catch {
        if (!cancelled) setSupplier(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const invitePortal = async () => {
    if (!supplier) return;
    setBusy(true);
    try {
      await api.post(`/suppliers/${supplier.id}/invite-portal`);
      toast.success('Portal invite sent');
      setSupplier({ ...supplier, portalInvited: true });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not invite supplier'));
    } finally {
      setBusy(false);
      setInviteOpen(false);
    }
  };

  const revokePortal = async () => {
    if (!supplier) return;
    setBusy(true);
    try {
      await api.post(`/suppliers/${supplier.id}/revoke-portal`);
      toast.success('Portal access revoked');
      setSupplier({ ...supplier, portalInvited: false });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not revoke access'));
    } finally {
      setBusy(false);
      setRevokeOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (!supplier) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Supplier Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState title="Supplier not found" description="No supplier matches this ID." />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={supplier.name}
        subtitle={supplier.contactPerson || supplier.email || 'Supplier'}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          <div className="flex gap-2 flex-wrap">
            {supplier.portalInvited ? (
              <Button variant="danger" onClick={() => setRevokeOpen(true)}>Revoke Portal</Button>
            ) : (
              <Button variant="secondary" onClick={() => setInviteOpen(true)}>Invite to Portal</Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Contact" />
          <CardBody className="text-sm space-y-1">
            <div>Email: {supplier.email || '—'}</div>
            <div>Phone: {supplier.phone || '—'}</div>
            <div>GSTIN: {supplier.gstin || '—'}</div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader
            title="Status"
            action={<Badge variant={supplier.status === 'ACTIVE' ? 'success' : 'danger'} dot>{supplier.status}</Badge>}
          />
          <CardBody className="text-sm">
            Portal: {supplier.portalInvited ? 'Invited / Active' : 'Not invited'}
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Address" />
          <CardBody className="text-sm">{supplier.address || '—'}</CardBody>
        </Card>
      </div>

      <Card padding="lg">
        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={[
            { key: 'purchases', label: 'Purchase History' },
            { key: 'payments', label: 'Payments' },
            { key: 'products', label: 'Products' },
            { key: 'performance', label: 'Performance' },
          ]}
        >
          {tab === 'purchases' && <SupplierPurchasesTab supplierId={supplier.id} />}
          {tab === 'payments' && <SupplierPaymentsTab supplierId={supplier.id} />}
          {tab === 'products' && <SupplierProductsTab supplierId={supplier.id} />}
          {tab === 'performance' && <SupplierPerformanceTab supplierId={supplier.id} />}
        </Tabs>
      </Card>

      <ConfirmDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onConfirm={invitePortal}
        title="Invite supplier to portal?"
        description="An email invite will be sent so the supplier can log in to the supplier portal."
        confirmLabel="Send Invite"
        loading={busy}
      />

      <ConfirmDialog
        open={revokeOpen}
        onClose={() => setRevokeOpen(false)}
        onConfirm={revokePortal}
        title="Revoke supplier portal access?"
        description="The supplier will immediately lose access to the supplier portal."
        confirmLabel="Revoke Access"
        variant="danger"
        loading={busy}
      />
    </div>
  );
}
