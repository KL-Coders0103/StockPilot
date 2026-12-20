// frontend/src/features/purchases/PurchaseListPage.tsx
import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Pagination from "../../components/ui/Pagination";
import Badge from "../../components/ui/Badge";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { usePurchases } from "../purchases/usePurchases";
import PurchaseFormModal from "../purchases/PurchaseFormModal";
import PurchaseReceiveModal from "../purchases/PurchaseReceiveModal";
import type { PurchaseOrder, PurchaseStatus } from "../purchases/types";

const STATUS_VARIANT: Record<
  PurchaseStatus,
  "neutral" | "info" | "warning" | "success" | "purple" | "danger"
> = {
  DRAFT: "neutral",
  SUBMITTED: "info",
  PARTIALLY_RECEIVED: "warning",
  RECEIVED: "success",
  CLOSED: "purple",
  CANCELLED: "danger",
};

export default function PurchaseListPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [receiving, setReceiving] = useState<PurchaseOrder | null>(null);

  const { orders, total, loading, error, refetch } = usePurchases({
    page: page - 1,
    size: pageSize,
    status: status || undefined,
  });

  const columns: Column<PurchaseOrder>[] = [
    {
      key: "poNumber",
      header: "PO Number",
      render: (o) => <span className="font-semibold">{o.poNumber}</span>,
    },
    {
      key: "supplierName",
      header: "Supplier",
      render: (o) => o.supplierName || "—",
    },
    {
      key: "branchName",
      header: "Branch",
      render: (o) => o.branchName || "—",
    },
    {
      key: "createdAt",
      header: "Date",
      render: (o) => new Date(o.createdAt).toLocaleDateString(),
    },
    {
      key: "totalAmount",
      header: "Total",
      align: "right",
      render: (o) => `₹${Number(o.totalAmount ?? 0).toFixed(2)}`,
    },
    {
      key: "status",
      header: "Status",
      render: (o) => (
        <Badge variant={STATUS_VARIANT[o.status]} dot>
          {o.status.replace("_", " ")}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (o) =>
        o.status === "SUBMITTED" || o.status === "PARTIALLY_RECEIVED" ? (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setReceiving(o);
            }}
          >
            Receive
          </Button>
        ) : null,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Purchase Orders"
        subtitle="Create draft POs, receive stock, and track supplier orders (US-PO-01, US-PO-02)"
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            New Purchase Order
          </Button>
        }
      />

      <div className="mb-4 max-w-xs">
        <Select
          label="Filter by status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All statuses" },
            { value: "DRAFT", label: "Draft" },
            { value: "SUBMITTED", label: "Submitted" },
            { value: "PARTIALLY_RECEIVED", label: "Partially Received" },
            { value: "RECEIVED", label: "Received" },
            { value: "CLOSED", label: "Closed" },
            { value: "CANCELLED", label: "Cancelled" },
          ]}
        />
      </div>

      {!loading && error ? (
        <EmptyState
          title="Could not load purchase orders"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={orders}
          rowKey={(o) => o.id}
          loading={loading}
          emptyTitle="No purchase orders yet"
          emptyDescription="Create your first purchase order to receive stock from suppliers."
          emptyAction={
            <Button onClick={() => setCreateOpen(true)}>
              New Purchase Order
            </Button>
          }
        />
      )}

      <Pagination
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />

      {createOpen && (
        <PurchaseFormModal
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onSaved={refetch}
        />
      )}

      {receiving && (
        <PurchaseReceiveModal
          open={!!receiving}
          onClose={() => setReceiving(null)}
          onSaved={() => {
            setReceiving(null);
            refetch();
          }}
          order={receiving}
        />
      )}
    </div>
  );
}
