import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import ErrorState from '../../components/ui/ErrorState';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import { useBranches } from './useBranches';

export default function BranchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { branches, loading, error, refetch } = useBranches();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const branch = branches.find((b) => b.id === id) ?? null;

  const toggleStatus = async () => {
    if (!branch) return;
    const nextStatus = branch.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    setBusy(true);
    try {
      await api.patch(`/branches/${branch.id}/status`, { status: nextStatus });
      toast.success(nextStatus === 'ACTIVE' ? 'Branch activated' : 'Branch deactivated');
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not update branch status'));
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="180px" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="sp-page">
        <ErrorState description={error} onRetry={refetch} />
      </div>
    );
  }

  if (!branch) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Branch Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState title="Branch not found" description="The requested branch could not be found." />
      </div>
    );
  }

  const isActive = branch.status === 'ACTIVE';

  return (
    <div className="sp-page">
      <PageHeader
        title={branch.name}
        subtitle={`Code: ${branch.code}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          <Button variant={isActive ? 'danger' : 'primary'} onClick={() => setConfirmOpen(true)}>
            {isActive ? 'Deactivate Branch' : 'Activate Branch'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader
            title="Status"
            action={<Badge variant={isActive ? 'success' : 'danger'} dot>{branch.status}</Badge>}
          />
          <CardBody className="text-sm text-(--color-text-muted)">
            Branch code: <span className="text-(--color-text) font-medium">{branch.code}</span>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Contact" />
          <CardBody className="text-sm space-y-1">
            <div>Phone: {branch.phone || '—'}</div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Address" />
          <CardBody className="text-sm">{branch.address || '—'}</CardBody>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={toggleStatus}
        title={isActive ? 'Deactivate branch?' : 'Activate branch?'}
        description={
          isActive
            ? 'This branch will be marked inactive and unavailable for new transactions.'
            : 'This branch will be reactivated for operations.'
        }
        confirmLabel={isActive ? 'Deactivate' : 'Activate'}
        variant={isActive ? 'danger' : 'primary'}
        loading={busy}
      />
    </div>
  );
}
