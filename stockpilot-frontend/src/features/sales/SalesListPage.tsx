import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Pagination from "../../components/ui/Pagination";
import Badge from "../../components/ui/Badge";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { useSales } from "./useSales";
import type { Sale } from "./types";
import { exportToCsv } from "../../utils/csvExport";

const PAYMENT_VARIANT: Record<
  Sale["paymentStatus"],
  "success" | "warning" | "danger" | "neutral"
> = {
  PAID: "success",
  PENDING: "warning",
  FAILED: "danger",
  REFUNDED: "neutral",
};

export default function SalesListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState("");

  const { sales, total, loading, error, refetch } = useSales({
    page: page - 1,
    size: pageSize,
    status: status || undefined,
  });

  const columns: Column<Sale>[] = [
    { key: "invoiceNumber", header: "Invoice #", sortable: true },
    {
      key: "createdAt",
      header: "Date",
      render: (s) => new Date(s.createdAt).toLocaleString(),
    },
    {
      key: "customerName",
      header: "Customer",
      render: (s) => s.customerName || "Walk-in",
    },
    {
      key: "cashierName",
      header: "Cashier",
      render: (s) => s.cashierName || "—",
    },
    {
      key: "total",
      header: "Total",
      align: "right",
      render: (s) => `₹${Number(s.total ?? 0).toFixed(2)}`,
    },
    {
      key: "paymentMethod",
      header: "Payment",
      render: (s) => (
        <Badge variant="info">{s.paymentMethod.replace("_", " ")}</Badge>
      ),
    },
    {
      key: "paymentStatus",
      header: "Status",
      render: (s) => (
        <Badge variant={PAYMENT_VARIANT[s.paymentStatus]} dot>
          {s.paymentStatus}
        </Badge>
      ),
    },
  ];

  const handleExport = () => {
    exportToCsv("sales", sales, [
      { key: "invoiceNumber", header: "Invoice" },
      { key: "customerName", header: "Customer" },
      { key: "cashierName", header: "Cashier" },
      { key: "total", header: "Total" },
      { key: "paymentMethod", header: "Payment Method" },
      { key: "paymentStatus", header: "Payment Status" },
      { key: "createdAt", header: "Date" },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Sales History"
        subtitle="Review past sales, payment details, and invoices (US-SALE-03)"
        actions={
          <div className="flex gap-2">
            <Link to="../sales-returns">
              <Button variant="secondary">Sales Returns</Button>
            </Link>
            <Button variant="secondary" onClick={handleExport}>
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="mb-4 max-w-xs">
        <Select
          label="Filter by payment status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All statuses" },
            { value: "PAID", label: "Paid" },
            { value: "PENDING", label: "Pending" },
            { value: "FAILED", label: "Failed" },
            { value: "REFUNDED", label: "Refunded" },
          ]}
        />
      </div>

      {!loading && error ? (
        <EmptyState
          title="Could not load sales"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={sales}
          rowKey={(s) => s.id}
          loading={loading}
          onRowClick={(s) => navigate(`sales/${s.id}`)}
          emptyTitle="No sales recorded yet"
          emptyDescription="Completed POS sales and invoices will appear here."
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
    </div>
  );
}
