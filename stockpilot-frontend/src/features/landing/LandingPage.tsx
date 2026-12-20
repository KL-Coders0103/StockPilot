// frontend/src/features/landing/LandingPage.tsx
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import Card, { CardHeader, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import LandingNavbar from "./LandingNavbar";
import LandingFooter from "./LandingFooter";

const FEATURES = [
  {
    title: "POS & Billing",
    description:
      "Fast barcode checkout, cash + online gateway payments, returns and loyalty redemption.",
    badge: "Sales",
  },
  {
    title: "Inventory & Batches",
    description:
      "Immutable stock ledger, branch transfers, FEFO expiry tracking, damaged stock & stock counts.",
    badge: "Inventory",
  },
  {
    title: "Purchases & Suppliers",
    description:
      "Draft purchase orders, partial/complete receiving, supplier portal collaboration & invoice upload.",
    badge: "Purchasing",
  },
  {
    title: "GST & E-Invoicing",
    description:
      "HSN validation, sequential immutable invoice numbers, IRN generation and GSTR-1/3B summaries.",
    badge: "Tax",
  },
  {
    title: "Multi-Currency",
    description:
      "Store transaction currency + FX rate on every money row; automatic reporting-currency conversion.",
    badge: "Finance",
  },
  {
    title: "AI Assistant",
    description:
      "Tenant-scoped business Q&A grounded in real stock, sales and reorder tool calls.",
    badge: "Intelligence",
  },
];

const PORTALS = [
  {
    role: "Owner",
    desc: "Full business control, branches, employees, tax, reports and billing.",
  },
  {
    role: "Manager",
    desc: "Branch operations, inventory adjustments, purchases, suppliers and alerts.",
  },
  {
    role: "Inventory Staff",
    desc: "Stock-in/out, stock counts, batches, damaged stock and movements.",
  },
  {
    role: "Cashier",
    desc: "POS cart, gateway payments, invoices, returns and loyalty.",
  },
  {
    role: "Supplier Portal",
    desc: "View assigned POs, acknowledge delivery, upload invoices.",
  },
  {
    role: "Customer Portal",
    desc: "View own orders, download invoices, check & redeem loyalty.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text)">
      <LandingNavbar />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Badge variant="info" className="mb-4">
          Multi-tenant Retail OS
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
          Run your retail store from one place.
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          StockPilot brings inventory, POS, purchasing, GST e-invoicing,
          multi-branch transfers, loyalty, supplier/customer portals and AI
          insights into one reliable web app.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/register">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">
              Sign In to Business
            </Button>
          </Link>
          <Link to="/portal/login">
            <Button variant="ghost" size="lg">
              Supplier / Customer Portal
            </Button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Everything your shop needs</h2>
          <p className="text-gray-600 mt-2">
            Built on immutable stock movements, atomic sales/purchases, and
            strict tenant isolation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <Card key={f.title} padding="lg">
              <CardHeader
                title={f.title}
                action={<Badge variant="neutral">{f.badge}</Badge>}
              />
              <CardBody>
                <p className="text-sm text-gray-600">{f.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* PORTALS */}
      <section id="portals" className="bg-white border-y border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">One app, role-aware portals</h2>
            <p className="text-gray-600 mt-2">
              Every team member and external partner sees only what they are
              allowed to see.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTALS.map((p) => (
              <Card key={p.role} padding="md">
                <h3 className="font-semibold text-base">{p.role}</h3>
                <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center"
      >
        <h2 className="text-3xl font-bold mb-10">Start in 3 steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <Card padding="lg">
            <span className="text-orange-600 font-bold text-sm">01</span>
            <h3 className="text-lg font-semibold mt-2">Create your business</h3>
            <p className="text-sm text-gray-600 mt-1">
              Register, set your default currency and create branches.
            </p>
          </Card>
          <Card padding="lg">
            <span className="text-orange-600 font-bold text-sm">02</span>
            <h3 className="text-lg font-semibold mt-2">
              Add catalogue & stock
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Import products, categories, units and receive stock from
              suppliers.
            </p>
          </Card>
          <Card padding="lg">
            <span className="text-orange-600 font-bold text-sm">03</span>
            <h3 className="text-lg font-semibold mt-2">
              Sell & track in real time
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Use POS, invite suppliers/customers to portals, and view live
              analytics.
            </p>
          </Card>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
