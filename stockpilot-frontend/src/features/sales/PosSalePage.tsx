// frontend/src/features/sales/PosSalePage.tsx
import { useMemo, useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import { useProducts } from "../products/useProducts";
import { useBranches } from "../businesses/useBranches";
import type { Product } from "../products/types";

interface CartItem {
  product: Product;
  qty: number;
}

export default function PosSalePage() {
  const toast = useToast();
  const { branches } = useBranches();
  const [search, setSearch] = useState("");
  const [branchId, setBranchId] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "ONLINE_GATEWAY">(
    "CASH",
  );
  const [discount, setDiscount] = useState("0");
  const [submitting, setSubmitting] = useState(false);

  const { products, loading } = useProducts({
    page: 0,
    size: 50,
    search,
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c,
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((c) => c.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((c) => (c.product.id === productId ? { ...c, qty } : c)),
    );
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, c) => sum + c.product.sellingPrice * c.qty, 0),
    [cart],
  );
  const discountNum = Number(discount) || 0;
  const total = Math.max(0, subtotal - discountNum);

  const completeSale = async () => {
    if (cart.length === 0) {
      toast.error("Cart is empty", "Add at least one product");
      return;
    }
    if (!branchId) {
      toast.error("Branch required", "Select a branch before checkout");
      return;
    }
    setSubmitting(true);
    try {
      const idempotencyKey = `pos-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      await api.post(
        "/sales",
        {
          branchId,
          discount: discountNum,
          paymentMethod,
          lines: cart.map((c) => ({
            productId: c.product.id,
            quantity: c.qty,
            unitPrice: c.product.sellingPrice,
          })),
        },
        {
          headers: { "Idempotency-Key": idempotencyKey },
        },
      );
      toast.success("Sale completed", "Invoice generated and stock deducted");
      setCart([]);
      setDiscount("0");
    } catch (err: unknown) {
      toast.error(
        "Checkout failed",
        getErrorMessage(err, "Could not complete sale"),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="New POS Sale"
        subtitle="Search/scan products, build cart, take payment (US-SALE-01, US-SALE-02)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Product Catalogue */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Search or scan barcode"
              placeholder="Name, SKU, or barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select
              label="Branch"
              value={branchId}
              required
              options={[
                { value: "", label: "Select branch" },
                ...branches.map((b) => ({
                  value: b.id,
                  label: `${b.name} (${b.code})`,
                })),
              ]}
              onChange={(e) => setBranchId(e.target.value)}
            />
          </div>

          {loading ? (
            <p className="text-sm text-gray-500">Loading products...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {products.map((p) => (
                <Card
                  key={p.id}
                  padding="md"
                  interactive
                  onClick={() => addToCart(p)}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-semibold text-sm">{p.name}</h4>
                      <p className="text-xs text-gray-500">{p.sku}</p>
                    </div>
                    <Badge variant="info">₹{p.sellingPrice}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Stock: {p.onHandQty ?? 0}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Right: Cart & Checkout */}
        <div>
          <Card padding="md">
            <CardHeader title="Cart" subtitle={`${cart.length} items`} />
            <CardBody className="space-y-3">
              {cart.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Click a product to add to cart.
                </p>
              ) : (
                cart.map((c) => (
                  <div
                    key={c.product.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <div className="font-medium text-sm">
                        {c.product.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        ₹{c.product.sellingPrice} x {c.qty}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => updateQty(c.product.id, c.qty - 1)}
                      >
                        −
                      </Button>
                      <span className="text-sm font-semibold">{c.qty}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => updateQty(c.product.id, c.qty + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                ))
              )}

              <Input
                label="Discount (₹)"
                type="number"
                min="0"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />

              <Select
                label="Payment Method"
                value={paymentMethod}
                options={[
                  { value: "CASH", label: "Cash" },
                  {
                    value: "ONLINE_GATEWAY",
                    label: "Online Gateway (Card/UPI)",
                  },
                ]}
                onChange={(e) =>
                  setPaymentMethod(e.target.value as "CASH" | "ONLINE_GATEWAY")
                }
              />

              <div className="border-t pt-3 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>-₹{discountNum.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                // fullWidth
                loading={submitting}
                onClick={completeSale}
                disabled={cart.length === 0}
              >
                Complete Sale
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
