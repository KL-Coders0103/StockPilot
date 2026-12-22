import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DatePicker from '../../components/ui/DatePicker';
import FileUpload from '../../components/ui/FileUpload';
import Input from '../../components/ui/Input';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierPODetail {
  id: string;
  poNumber: string;
  status: string;
  totalAmount: number;
  currencyCode?: string;
  createdAt: string;
  deliveryDate?: string | null;
}

export default function SupplierPODetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const [po, setPo] = useState<SupplierPODetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/supplier-portal/purchase-orders/${id}`);
        if (!cancelled) {
          const data: SupplierPODetail | null = res.data?.data ?? res.data ?? null;
          setPo(data);
          if (data?.deliveryDate) setDeliveryDate(data.deliveryDate.slice(0, 10));
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load purchase order'));
          setPo(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAcknowledge = async () => {
    if (!po) return;
    setBusy(true);
    try {
      await api.post(`/supplier-portal/purchase-orders/${po.id}/acknowledge`);
      toast.success('Purchase order acknowledged');
      setPo({ ...po, status: 'ACKNOWLEDGED' });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not acknowledge PO'));
    } finally {
      setBusy(false);
    }
  };

  const handleDeliveryUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!po || !deliveryDate) return;
    setBusy(true);
    try {
      await api.patch(`/supplier-portal/purchase-orders/${po.id}/delivery`, { deliveryDate });
      toast.success('Delivery date updated');
      setPo({ ...po, deliveryDate });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not update delivery date'));
    } finally {
      setBusy(false);
    }
  };

  const handleInvoiceUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!po || !invoiceFile) {
      toast.error('Missing file', 'Please select an invoice file to upload');
      return;
    }
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append('invoiceNumber', invoiceNumber);
      formData.append('file', invoiceFile);
      await api.post(`/supplier-portal/purchase-orders/${po.id}/invoices`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Invoice uploaded');
      setInvoiceNumber('');
      setInvoiceFile(null);
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not upload invoice'));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="sp-page"><SkeletonLoader height="200px" /></div>;
  if (error || !po) {
    return (
      <div className="sp-page">
        <PageHeader title="Purchase Order" backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>} />
        <ErrorState title={error ? 'Could not load PO' : 'PO not found'} description={error ?? 'No purchase order matches this ID.'} />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={`PO ${po.poNumber}`}
        subtitle={`Issued ${new Date(po.createdAt).toLocaleDateString()}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          <div className="flex items-center gap-3">
            <Badge variant="info">{po.status}</Badge>
            <Button onClick={handleAcknowledge} loading={busy}>Acknowledge PO</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="lg">
          <CardHeader title="Order Summary" />
          <CardBody className="space-y-2 text-sm">
            <div>Total Amount: <b><MoneyDisplay amount={po.totalAmount} currencyCode={po.currencyCode} /></b></div>
            <div>Current Delivery Date: {po.deliveryDate ? new Date(po.deliveryDate).toLocaleDateString() : 'Not set'}</div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Delivery Update" />
          <CardBody>
            <form onSubmit={handleDeliveryUpdate} className="space-y-3">
              <DatePicker label="Expected Delivery Date" value={deliveryDate} onChange={setDeliveryDate} required />
              <Button type="submit" variant="secondary" loading={busy}>Update Delivery Date</Button>
            </form>
          </CardBody>
        </Card>
      </div>

      <Card padding="lg">
        <CardHeader title="Upload Invoice" />
        <CardBody>
          <form onSubmit={handleInvoiceUpload} className="space-y-4">
            <Input label="Invoice Number" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} required />
            <FileUpload label="Invoice File (PDF or Image)" accept=".pdf,image/*" onChange={setInvoiceFile} required />
            <Button type="submit" loading={busy}>Upload Invoice</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
