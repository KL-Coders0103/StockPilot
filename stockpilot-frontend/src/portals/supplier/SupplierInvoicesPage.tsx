import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import EmptyState from "../../components/ui/EmptyState";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import {
  useSupplierInvoices,
  useSupplierPurchaseOrders,
  uploadSupplierInvoice,
  type SupplierInvoice,
} from "../../features/supplierPortal/useSupplierPortal";

export default function SupplierInvoicesPage() {
  const toast = useToast();
  const { invoices, loading, error, refetch } = useSupplierInvoices();
  const { orders } = useSupplierPurchaseOrders();

  const [uploadOpen, setUploadOpen] = useState(false);
  const [poId, setPoId] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !poId) {
      toast.error("Missing fields", "Select a PO and attach a file");
      return;
    }
    setSaving(true);
    try {
      await uploadSupplierInvoice({
        poId,
        invoiceNumber,
        amount: Number(amount),
        file,
      });
      toast.success("Invoice uploaded");
      setUploadOpen(false);
      setPoId("");
      setInvoiceNumber("");
      setAmount("");
      setFile(null);
      await refetch();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not upload invoice"));
    } finally {
      setSaving(false);
    }
  };

  const columns: Column<SupplierInvoice>[] = [
    { key: "invoiceNumber", header: "Invoice Number" },
    { key: "poNumber", header: "PO Number", render: (i) => i.poNumber || "—" },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (i) => `₹${Number(i.amount ?? 0).toFixed(2)}`,
    },
    {
      key: "createdAt",
      header: "Uploaded",
      render: (i) => new Date(i.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Invoices"
        subtitle="Upload and review invoices against purchase orders (US-SUPP-02)"
        actions={
          <Button onClick={() => setUploadOpen(true)}>Upload Invoice</Button>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load invoices"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={invoices}
          rowKey={(i) => i.id}
          loading={loading}
          emptyTitle="No invoices uploaded"
          emptyDescription="Upload invoices against your purchase orders."
        />
      )}

      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Invoice"
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <Select
            label="Purchase Order"
            value={poId}
            required
            options={[
              { value: "", label: "Select PO" },
              ...orders.map((o) => ({ value: o.id, label: o.poNumber })),
            ]}
            onChange={(e) => setPoId(e.target.value)}
          />
          <Input
            label="Invoice Number"
            value={invoiceNumber}
            required
            onChange={(e) => setInvoiceNumber(e.target.value)}
          />
          <Input
            label="Amount"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            required
            onChange={(e) => setAmount(e.target.value)}
          />
          <div>
            <label className="block text-sm font-medium mb-1">
              Invoice File (PDF/JPG/PNG)
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setUploadOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Upload
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
