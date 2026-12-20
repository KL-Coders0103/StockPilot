// frontend/src/features/units/UnitListPage.tsx
import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { useUnits } from "./useUnits";
import UnitFormModal from "./UnitFormModal";
import type { Unit } from "./types";

export default function UnitListPage() {
  const { units, loading, error, refetch } = useUnits();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Unit | null>(null);

  const columns: Column<Unit>[] = [
    { key: "name", header: "Name", sortable: true },
    { key: "abbreviation", header: "Code" },
    {
      key: "status",
      header: "Status",
      render: (u) => (
        <Badge variant={u.status === "ACTIVE" ? "success" : "danger"} dot>
          {u.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (u) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(u);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Units of Measure"
        subtitle="Manage measurement units for products"
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            Add Unit
          </Button>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load units"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={units}
          rowKey={(u) => u.id}
          loading={loading}
          emptyTitle="No units found"
          emptyDescription="Create units like KG, PCS, BOX to assign to products."
        />
      )}

      {modalOpen && (
        <UnitFormModal
          key={editing?.id ?? "new"}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          unit={editing}
        />
      )}
    </div>
  );
}
