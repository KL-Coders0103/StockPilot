import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";

export default function StockInPage() {
  const toast = useToast();
  const [form, setForm] = useState({
    productId: "",
    branchId: "",
    quantity: "",
    reference: "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post("/inventory/stock-in", {
        productId: form.productId,
        branchId: form.branchId,
        quantity: Number(form.quantity),
        reference: form.reference,
      });
      toast.success("Stock received");
      setForm({ productId: "", branchId: "", quantity: "", reference: "" });
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not record stock-in"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Receive Stock"
        subtitle="Record stock-in (US-INV-01)"
      />
      <Card padding="lg">
        <CardHeader title="Stock-In Form" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4 max-w-md">
            <Input
              label="Product ID"
              value={form.productId}
              required
              onChange={(e) => setForm({ ...form, productId: e.target.value })}
            />
            <Input
              label="Branch ID"
              value={form.branchId}
              required
              onChange={(e) => setForm({ ...form, branchId: e.target.value })}
            />
            <Input
              label="Quantity"
              type="number"
              min="0"
              step="0.001"
              value={form.quantity}
              required
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            />
            <Input
              label="Reference"
              value={form.reference}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
            />
            <Button type="submit" loading={saving}>
              Receive Stock
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
