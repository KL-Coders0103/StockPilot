import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Pagination from '../../components/ui/Pagination';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useProducts } from './useProducts';
import { useCategories } from '../categories/useCategories';
import ProductFormModal from './ProductFormModal';
import type { Product } from './types';
import { exportToCsv } from '../../utils/csvExport';

export default function ProductListPage() {
  const navigate = useNavigate();
  const { categories } = useCategories();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const { products, total, loading, refetch } = useProducts({
    page: page - 1,
    size: pageSize,
    search,
    categoryId,
  });

  const columns: Column<Product>[] = [
    {
      key: 'name',
      header: 'Product',
      sortable: true,
      render: (p) => (
        <div>
          <div className="font-medium">{p.name}</div>
          <div className="text-xs text-gray-500">SKU: {p.sku}</div>
        </div>
      ),
    },
    { key: 'categoryName', header: 'Category', render: (p) => p.categoryName || '—' },
    { key: 'unitName', header: 'Unit', render: (p) => p.unitName || '—' },
    {
      key: 'purchasePrice',
      header: 'Purchase',
      align: 'right',
      render: (p) => `₹${Number(p.purchasePrice ?? 0).toFixed(2)}`,
    },
    {
      key: 'sellingPrice',
      header: 'Selling',
      align: 'right',
      render: (p) => `₹${Number(p.sellingPrice ?? 0).toFixed(2)}`,
    },
    {
      key: 'onHandQty',
      header: 'Stock',
      align: 'right',
      render: (p) => {
        const qty = p.onHandQty ?? 0;
        const reorder = p.reorderLevel ?? 0;
        const low = qty <= reorder;
        return (
          <Badge variant={qty === 0 ? 'danger' : low ? 'warning' : 'success'}>
            {qty}
          </Badge>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (p) => (
        <Badge variant={p.status === 'ACTIVE' ? 'success' : 'neutral'} dot>
          {p.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (p) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setEditing(p);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  const handleExport = () => {
    exportToCsv('products', products, [
      { key: 'name', header: 'Name' },
      { key: 'sku', header: 'SKU' },
      { key: 'barcode', header: 'Barcode' },
      { key: 'categoryName', header: 'Category' },
      { key: 'unitName', header: 'Unit' },
      { key: 'purchasePrice', header: 'Purchase Price' },
      { key: 'sellingPrice', header: 'Selling Price' },
      { key: 'onHandQty', header: 'On Hand' },
      { key: 'status', header: 'Status' },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Products"
        subtitle="Manage your product catalogue (US-PROD-01, US-PROD-03)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Product
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Input
          placeholder="Search by name, SKU, or barcode..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <Select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setPage(1);
          }}
          options={[
            { value: '', label: 'All Categories' },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
      </div>

      <DataTable
        columns={columns}
        data={products}
        rowKey={(p) => p.id}
        loading={loading}
        onRowClick={(p) => navigate(`products/${p.id}`)}
        emptyTitle="No products found"
        emptyDescription="Add your first product or adjust filters."
        emptyAction={<Button onClick={() => setModalOpen(true)}>Add Product</Button>}
      />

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

      {modalOpen && (
        <ProductFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          product={editing}
        />
      )}
    </div>
  );
}