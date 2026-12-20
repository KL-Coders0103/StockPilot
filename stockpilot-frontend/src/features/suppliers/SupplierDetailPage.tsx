import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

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

type TabKey = 'purchases' | 'payments' | 'products' | 'performance';

export default function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();

  const [supplier, setSupplier] = useState<SupplierDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>('purchases');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  // Simple fetch (can be replaced with a hook later)
  if (loading && id) {
    (async () => {
      try {
        const res = await api.get(`/suppliers/${id}`);
        setSupplier(res.data?.data ?? res.data ?? null);
      } catch {
        setSupplier(null);
      } finally {
        setLoading(false);
      }
    })();
  }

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
      <div className="p-6">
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
        <p className="text-sm text-red-600">Supplier not found</p>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={supplier.name}
        subtitle={supplier.contactPerson || supplier.email || 'Supplier'}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
        actions={
          <div className="flex gap-2 flex-wrap">
            {supplier.portalInvited ? (
              <Button variant="danger" onClick={() => setRevokeOpen(true)}>
                Revoke Portal
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setInviteOpen(true)}>
                Invite to Portal
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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
            action={
              <Badge variant={supplier.status === 'ACTIVE' ? 'success' : 'danger'} dot>
                {supplier.status}
              </Badge>
            }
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

      <div className="flex gap-2 border-b mb-4">
        {([
          { key: 'purchases', label: 'Purchase History' },
          { key: 'payments', label: 'Payments' },
          { key: 'products', label: 'Products' },
          { key: 'performance', label: 'Performance' },
        ] as { key: TabKey; label: string }[]).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
              tab === t.key
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card padding="lg">
        <CardBody className="text-sm text-gray-600">
          {tab === 'purchases' && 'Purchase history for this supplier will appear here (GET /suppliers/:id/purchases).'}
          {tab === 'payments' && 'Supplier payment tracking will appear here (GET /suppliers/:id/payments).'}
          {tab === 'products' && 'Products associated with this supplier will appear here (GET /suppliers/:id/products).'}
          {tab === 'performance' && 'Lead time, delivery reliability and supplier comparison metrics will appear here (GET /suppliers/:id/performance).'}
        </CardBody>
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