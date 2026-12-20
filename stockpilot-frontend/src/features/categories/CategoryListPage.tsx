import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import SkeletonLoader from "../../components/ui/SkeletonLoader";
import { useCategories, type Category } from "./useCategories";
import CategoryFormModal from "./CategoryFormModal";

export default function CategoryListPage() {
  const { categories, loading, refetch } = useCategories();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  return (
    <div className="sp-page">
      <PageHeader
        title="Categories"
        subtitle="Organize products into groups"
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            Add Category
          </Button>
        }
      />
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <SkeletonLoader key={i} height="100px" radius="lg" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Group your products for faster POS lookup and reporting."
          action={
            <Button onClick={() => setModalOpen(true)}>Create Category</Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card
              key={cat.id}
              interactive
              onClick={() => {
                setEditing(cat);
                setModalOpen(true);
              }}
            >
              <CardHeader
                title={cat.name}
                subtitle={cat.description || "No description"}
              />
              <CardBody>
                <Badge variant="info">{cat.productCount ?? 0} products</Badge>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
      {modalOpen && (
        <CategoryFormModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          category={editing}
        />
      )}
    </div>
  );
}
