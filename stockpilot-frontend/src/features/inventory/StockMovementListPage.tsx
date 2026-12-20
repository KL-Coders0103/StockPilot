import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Pagination from "../../components/ui/Pagination";
import Badge from "../../components/ui/Badge";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { useStockMovements } from "./useInventory";
import type { StockMovement, MovementType } from "./types";
import StockAdjustModal from "./StockAdjustModal";
import StockTransferModal from "./StockTransferModal";
import { exportToCsv } from "../../utils/csvExport";

const TYPE_VARIANT: Record<
  MovementType,
  "success" | "danger" | "info" | "warning" | "neutral" | "purple"
> = {
  STOCK_IN: "success",
  PURCHASE_RECEIPT: "success",
  STOCK_OUT: "danger",
  SALE: "danger",
  ADJUSTMENT: "warning",
  TRANSFER_OUT: "info",
  TRANSFER_IN: "info",
  SALE_RETURN: "purple",
  DAMAGED: "danger",
  COUNT_RECONCILE: "neutral",
};

export default function StockMovementListPage() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);

  const { movements, total, loading, error, refetch } = useStockMovements({
    page: page - 1,
    size: 20,
    type: type || undefined,
  });

  const columns: Column<StockMovement>[] = [
    {
      key: "createdAt",
      header: "Date",
      render: (m) => new Date(m.createdAt).toLocaleString(),
    },
    {
      key: "productName",
      header: "Product",
      render: (m) => (
        <div>
          <div className="font-medium">{m.productName}</div>
          <div className="text-xs text-gray-500">{m.sku}</div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (m) => (
        <Badge variant={TYPE_VARIANT[m.type]} dot>
          {m.type.replace("_", " ")}
        </Badge>
      ),
    },
    {
      key: "quantity",
      header: "Qty",
      align: "right",
      render: (m) => (
        <span
          className={
            m.quantity >= 0
              ? "text-green-700 font-semibold"
              : "text-red-700 font-semibold"
          }
        >
          {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
        </span>
      ),
    },
    { key: "reference", header: "Reference" },
    { key: "actorName", header: "By" },
  ];

  const handleExport = () => {
    exportToCsv("stock-movements", movements, [
      { key: "createdAt", header: "Date" },
      { key: "productName", header: "Product" },
      { key: "sku", header: "SKU" },
      { key: "type", header: "Type" },
      { key: "quantity", header: "Quantity" },
      { key: "reference", header: "Reference" },
      { key: "actorName", header: "By" },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Stock Movements"
        subtitle="Immutable ledger of all inventory changes (US-INV-07)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>
              Export CSV
            </Button>
            <Button variant="secondary" onClick={() => setTransferOpen(true)}>
              Transfer Stock
            </Button>
            <Button onClick={() => setAdjustOpen(true)}>Adjust Stock</Button>
          </div>
        }
      />

      <div className="mb-4 max-w-xs">
        <Select
          label="Filter by type"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All types" },
            { value: "STOCK_IN", label: "Stock In" },
            { value: "STOCK_OUT", label: "Stock Out" },
            { value: "ADJUSTMENT", label: "Adjustment" },
            { value: "TRANSFER_OUT", label: "Transfer Out" },
            { value: "TRANSFER_IN", label: "Transfer In" },
            { value: "SALE", label: "Sale" },
            { value: "PURCHASE_RECEIPT", label: "Purchase Receipt" },
            { value: "DAMAGED", label: "Damaged" },
          ]}
        />
      </div>

      {!loading && error ? (
        <EmptyState
          title="Could not load stock movements"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={movements}
          rowKey={(m) => m.id}
          loading={loading}
          emptyTitle="No stock movements"
          emptyDescription="Movements appear here when stock is received, sold, adjusted, or transferred."
        />
      )}

      <Pagination
        page={page}
        pageSize={20}
        total={total}
        onPageChange={setPage}
      />

      {adjustOpen && (
        <StockAdjustModal
          open={adjustOpen}
          onClose={() => setAdjustOpen(false)}
          onSaved={refetch}
        />
      )}
      {transferOpen && (
        <StockTransferModal
          open={transferOpen}
          onClose={() => setTransferOpen(false)}
          onSaved={refetch}
        />
      )}
    </div>
  );
}
