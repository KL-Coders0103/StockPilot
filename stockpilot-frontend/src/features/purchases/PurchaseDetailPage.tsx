import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable, { type Column } from '../../components/ui/DataTable';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { usePurchaseDetail } from './usePurchaseDetail';
import PurchaseReceiveModal from './PurchaseReceiveModal';
import PurchaseReturnModal from './PurchaseReturnModal';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { PurchaseLine, PurchaseReceipt, PurchaseStatus } from './types';

const STATUS_VARIANT: Record<
  PurchaseStatus,
  'neutral' | 'info' | 'warning' | 'success' | 'purple' | 'danger'
> = {
  DRAFT: 'neutral',
  SUBMITTED: 'info',
  PARTIALLY_RECEIVED: 'warning',
  RECEIVED: 'success',
  CLOSED: 'purple',
  CANCELLED: 'danger',
};

export default function PurchaseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { order, loading, error, refetch } = usePurchaseDetail(id);

  const [receiveOpen, setReceiveOpen] = useState(false);
  const [returnOpen, setReturnOpen] = useState(false);
  const [closeConfirm, setCloseConfirm] = useState(false);
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);

  if (loading) {
    return (
      <div className="p-6">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Purchase Order Details"
          backButton={
            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Back
            </Button>
          }
        />
        <p className="text-red-600 text-sm">{error || 'Purchase order not found'}</p>
      </div>
    );
  }

  const canReceive =
    order.status === 'SUBMITTED' || order.status === 'PARTIALLY_RECEIVED';
  const canClose = order.status === 'RECEIVED';
  const canCancel =
    order.status === 'DRAFT' || order.status === 'SUBMITTED';

  const lineColumns: Column<PurchaseLine>[] = [
    {
      key: 'productName',
      header: 'Product',
      render: (l) => l.productName || l.productId,
    },
    { key: 'sku', header: 'SKU', render: (l) => l.sku || '—' },
    { key: 'orderedQty', header: 'Ordered', align: 'right' },
    {
      key: 'receivedQty',
      header: 'Received',
      align: 'right',
      render: (l) => l.receivedQty ?? 0,
    },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      align: 'right',
      render: (l) => <MoneyDisplay amount={l.unitPrice} currencyCode={order.currencyCode} />,
    },
    {
      key: 'lineTotal',
      header: 'Total',
      align: 'right',
      render: (l) => (
        <MoneyDisplay
          amount={l.lineTotal ?? l.orderedQty * l.unitPrice}
          currencyCode={order.currencyCode}
        />
      ),
    },
  ];

  const receiptColumns: Column<PurchaseReceipt>[] = [
    { key: 'id', header: 'Receipt #', render: (r) => r.id.slice(0, 8) },
    {
      key: 'receivedAt',
      header: 'Received At',
      render: (r) => new Date(r.receivedAt).toLocaleString(),
    },
    { key: 'receivedBy', header: 'By', render: (r) => r.receivedBy || '—' },
    { key: 'notes', header: 'Notes', render: (r) => r.notes || '—' },
  ];

  const handleClose = async () => {
    setActionBusy(true);
    try {
      await api.post(`/purchase-orders/${order.id}/close`);
      toast.success('Purchase order closed');
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not close PO'));
    } finally {
      setActionBusy(false);
      setCloseConfirm(false);
    }
  };

  const handleCancel = async () => {
    setActionBusy(true);
    try {
      await api.post(`/purchase-orders/${order.id}/cancel`);
      toast.success('Purchase order cancelled');
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not cancel PO'));
    } finally {
      setActionBusy(false);
      setCancelConfirm(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title={`Purchase Order ${order.poNumber}`}
        subtitle={`Created: ${new Date(order.createdAt).toLocaleString()}`}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
        actions={
          <div className="flex gap-2 flex-wrap">
            {canReceive && (
              <Button onClick={() => setReceiveOpen(true)}>Receive Goods</Button>
            )}
            {canReceive && (
              <Button variant="secondary" onClick={() => setReturnOpen(true)}>
                Purchase Return
              </Button>
            )}
            {canClose && (
              <Button variant="secondary" onClick={() => setCloseConfirm(true)}>
                Close PO
              </Button>
            )}
            {canCancel && (
              <Button variant="danger" onClick={() => setCancelConfirm(true)}>
                Cancel PO
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card padding="lg">
          <CardHeader title="Supplier" />
          <CardBody className="text-sm">{order.supplierName || order.supplierId}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Branch" />
          <CardBody className="text-sm">{order.branchName || order.branchId}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader
            title="Status"
            action={
              <Badge variant={STATUS_VARIANT[order.status]} dot>
                {order.status.replace('_', ' ')}
              </Badge>
            }
          />
          <CardBody className="text-sm">Currency: {order.currencyCode || 'INR'}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Total" />
          <CardBody className="text-lg font-bold">
            <MoneyDisplay amount={order.totalAmount} currencyCode={order.currencyCode} />
          </CardBody>
        </Card>
      </div>

      <Card padding="lg" className="mb-6">
        <CardHeader title="Order Lines" />
        <CardBody>
          <DataTable
            columns={lineColumns}
            data={order.lines ?? []}
            rowKey={(l) => l.id ?? l.productId}
            emptyTitle="No lines on this PO"
          />
        </CardBody>
      </Card>

      <Card padding="lg">
        <CardHeader title="Goods Receipt History" subtitle="US-PO-10, US-PO-11" />
        <CardBody>
          <DataTable
            columns={receiptColumns}
            data={order.receipts ?? []}
            rowKey={(r) => r.id}
            emptyTitle="No receipts posted yet"
            emptyDescription="Use Receive Goods to post received quantities and update stock."
          />
        </CardBody>
      </Card>

      {receiveOpen && (
        <PurchaseReceiveModal
          open={receiveOpen}
          onClose={() => setReceiveOpen(false)}
          onSaved={refetch}
          order={order}
        />
      )}

      {returnOpen && (
        <PurchaseReturnModal
          open={returnOpen}
          onClose={() => setReturnOpen(false)}
          order={order}
          onSaved={() => navigate('../../purchase-returns')}
        />
      )}

      <ConfirmDialog
        open={closeConfirm}
        onClose={() => setCloseConfirm(false)}
        onConfirm={handleClose}
        title="Close purchase order?"
        description="Closing marks the PO as completed. No further receiving is allowed."
        confirmLabel="Close PO"
        loading={actionBusy}
      />

      <ConfirmDialog
        open={cancelConfirm}
        onClose={() => setCancelConfirm(false)}
        onConfirm={handleCancel}
        title="Cancel purchase order?"
        description="Cancellation is only allowed for draft or submitted orders. Received quantities are never silently removed."
        confirmLabel="Cancel PO"
        variant="danger"
        loading={actionBusy}
      />
    </div>
  );
}