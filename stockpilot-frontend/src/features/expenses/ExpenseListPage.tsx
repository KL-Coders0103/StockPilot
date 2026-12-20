import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useExpenses } from './useExpenses';
import ExpenseFormModal from './ExpenseFormModal';
import type { Expense } from './types';
import { exportToCsv } from '../../utils/csvExport';

export default function ExpenseListPage() {
  const { expenses, loading, error, refetch } = useExpenses();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  const columns: Column<Expense>[] = [
    {
      key: 'category',
      header: 'Category',
      render: (e) => <Badge variant="info">{e.category}</Badge>,
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (e) => `₹${Number(e.amount ?? 0).toFixed(2)}`,
    },
    { key: 'currencyCode', header: 'Currency' },
    {
      key: 'expenseDate',
      header: 'Date',
      render: (e) =>
        e.expenseDate ? new Date(e.expenseDate).toLocaleDateString() : '—',
    },
    { key: 'description', header: 'Description', render: (e) => e.description || '—' },
    {
      key: 'actions',
      header: '',
      render: (e) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(e);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  const handleExport = () => {
    exportToCsv('expenses', expenses, [
      { key: 'category', header: 'Category' },
      { key: 'amount', header: 'Amount' },
      { key: 'currencyCode', header: 'Currency' },
      { key: 'expenseDate', header: 'Date' },
      { key: 'description', header: 'Description' },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Expenses"
        subtitle="Track operating expenses (US-EXP-01)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Expense
            </Button>
          </div>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load expenses"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={expenses}
          rowKey={(e) => e.id}
          loading={loading}
          emptyTitle="No expenses yet"
          emptyDescription="Record rent, utilities, salaries, and other business expenses."
        />
      )}

      {modalOpen && (
        <ExpenseFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          expense={editing}
        />
      )}
    </div>
  );
}