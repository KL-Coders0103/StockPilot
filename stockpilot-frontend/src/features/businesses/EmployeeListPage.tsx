import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useEmployees } from './useEmployees';
import EmployeeFormModal from './EmployeeFormModal';
import type { Employee } from './types';
import { exportToCsv } from '../../utils/csvExport';

const ROLE_VARIANT: Record<Employee['role'], 'info' | 'purple' | 'warning' | 'success'> = {
  OWNER: 'purple',
  MANAGER: 'info',
  INVENTORY_STAFF: 'warning',
  CASHIER: 'success',
};

export default function EmployeeListPage() {
  const { employees, loading, error, refetch } = useEmployees();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);

  const columns: Column<Employee>[] = [
    {
      key: 'name',
      header: 'Employee',
      render: (e) => (
        <div>
          <div className="font-medium">{e.name}</div>
          <div className="text-xs text-gray-500">{e.email}</div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (e) => <Badge variant={ROLE_VARIANT[e.role]}>{e.role.replace('_', ' ')}</Badge>,
    },
    { key: 'branchName', header: 'Branch', render: (e) => e.branchName || 'All branches' },
    { key: 'phone', header: 'Phone', render: (e) => e.phone || '—' },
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
    exportToCsv('employees', employees, [
      { key: 'name', header: 'Name' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'role', header: 'Role' },
      { key: 'branchName', header: 'Branch' },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Employees"
        subtitle="Manage team members and roles (US-EMP-01)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Employee
            </Button>
          </div>
        }
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load employees"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={employees}
          rowKey={(e) => e.id}
          loading={loading}
          emptyTitle="No employees yet"
          emptyDescription="Add team members and assign them to branches."
        />
      )}
      {modalOpen && (
        <EmployeeFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          employee={editing}
        />
      )}
    </div>
  );
}