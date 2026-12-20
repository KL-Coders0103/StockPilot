// frontend/src/features/products/ProductDetailPage.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import SkeletonLoader from "../../components/ui/SkeletonLoader";
import { getProductDetail } from "./useProducts";
import type { Product } from "./types";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    getProductDetail(id)
      .then((p) => {
        if (!cancelled) setProduct(p);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading)
    return (
      <div className="p-6">
        <SkeletonLoader height="200px" />
      </div>
    );
  if (!product) return <div className="p-6">Product not found</div>;

  const isArchived = product.status === "ARCHIVED";

  return (
    <div className="sp-page">
      <PageHeader
        title={product.name}
        subtitle={`SKU: ${product.sku}`}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
        actions={
          <Badge variant={isArchived ? "danger" : "success"}>
            {product.status}
          </Badge>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader title="Pricing" />
          <CardBody className="space-y-2 text-sm">
            <div>
              Selling Price:{" "}
              <b>₹{Number(product.sellingPrice ?? 0).toFixed(2)}</b>
            </div>
            <div>
              Purchase Price: ₹{Number(product.purchasePrice ?? 0).toFixed(2)}
            </div>
            <div>HSN Code: {product.hsnCode || "—"}</div>
            <div>Currency: {product.currencyCode || "INR"}</div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Stock & Context" />
          <CardBody className="space-y-2 text-sm">
            <div>
              On-hand Quantity:{" "}
              <b>
                {product.onHandQty ?? 0} {product.unitName ?? ""}
              </b>
            </div>
            <div>Category: {product.categoryName || "—"}</div>
            <div>Reorder Level: {product.reorderLevel ?? 0}</div>
            <div className="text-xs text-gray-500 pt-2">
              Inventory & sales history tabs will wire to
              `/products/:id/context` when backend context endpoint is ready.
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
