import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useStockCounts } from "./useInventory";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { StockCount } from "./types";
import EmptyState from "../../components/ui/EmptyState";

export default function StockCountPage() {
  const { counts, loading, error, refetch } = useStockCounts();
  const toast = useToast();
  const [reconcilingId, setReconcilingId] = useState<string | null>(null);

  const reconcile = async (id: string) => {
    setReconcilingId(id);
    try {
      await api.post(`/inventory/stock-counts/${id}/reconcile`);
      toast.success("Reconciled", "Adjustment movements posted");
      refetch();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not reconcile"));
    } finally {
      setReconcilingId(null);
    }
  };

  const columns: Column<StockCount>[] = [
    { key: "id", header: "Count ID", render: (c) => c.id.slice(0, 8) },
    { key: "branchName", header: "Branch" },
    {
      key: "createdAt",
      header: "Created",
      render: (c) => new Date(c.createdAt).toLocaleDateString(),
    },
    {
      key: "status",
      header: "Status",
      render: (c) => (
        <Badge
          variant={
            c.status === "RECONCILED"
              ? "success"
              : c.status === "SUBMITTED"
                ? "warning"
                : "neutral"
          }
        >
          {c.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (c) =>
        c.status === "SUBMITTED" ? (
          <Button
            loading={reconcilingId === c.id}
            onClick={() => reconcile(c.id)}
          >
            Reconcile
          </Button>
        ) : null,
    },
  ];
  if (!loading && error) {
    return (
      <div className="sp-page">
        <PageHeader title="Stock Counts" subtitle="US-INV-04" />
        <EmptyState
          title="Could not load stock counts"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      </div>
    );
  }
  <DataTable
    columns={columns}
    data={counts}
    rowKey={(c) => c.id}
    loading={loading}
    emptyTitle="No stock counts"
    emptyDescription="Create a stock count to reconcile physical vs system stock."
  />;
}
