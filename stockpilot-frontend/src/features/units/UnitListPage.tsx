// frontend/src/features/units/UnitListPage.tsx
import { useState } from 'react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable, { type Column } from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import { useUnits, type Unit } from './useUnits';
import UnitFormModal from './UnitFormModal';

/**
 * Units management page.
 * Lists all measurement units and allows creating/editing via modal.
 * Story: US-CAT-01 (unit management)
 */
export default function UnitListPage() {
  const { units, loading, refetch } = useUnits();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Unit | null>(null);

  const columns: Column<Unit>[] = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'code', header: 'Code' },
    {
      key: 'allowDecimal',
      header: 'Decimal Qty',
      render: (u) =>
        u.allowDecimal ? (
          <Badge variant="success">Yes</Badge>
        ) : (
          <Badge variant="neutral">No</Badge>
        ),
    },
    {
      key: 'actions',
      header: '',
      render: (u) => (
        <Button
          variant="ghost"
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

      <DataTable
        columns={columns}
        data={units}
        rowKey={(u) => u.id}
        loading={loading}
        emptyTitle="No units found"
        emptyDescription="Create units like KG, PCS, BOX to assign to products."
      />

      {modalOpen && (
        <UnitFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          unit={editing}
        />
      )}
    </div>
  );
}