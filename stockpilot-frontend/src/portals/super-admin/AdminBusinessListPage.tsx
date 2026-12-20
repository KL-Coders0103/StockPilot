import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';

interface BusinessRow {
  id: string;
  name: string;
  status: string;
  plan: string;
}

const SAMPLE: BusinessRow[] = [];

export default function AdminBusinessListPage() {
  const columns: Column<BusinessRow>[] = [
    { key: 'name', header: 'Business Name' },
    { key: 'status', header: 'Status' },
    { key: 'plan', header: 'Plan' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Businesses"
        subtitle="Platform-level business list"
      />
      <DataTable
        columns={columns}
        data={SAMPLE}
        rowKey={(b) => b.id}
        emptyTitle="No businesses loaded"
        emptyDescription="Hook to /platform-admin/businesses API."
      />
    </div>
  );
}