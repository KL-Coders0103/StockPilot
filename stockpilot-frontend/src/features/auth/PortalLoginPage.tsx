import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

type PortalKind = "supplier" | "customer";

interface PortalLoginResponse {
  accessToken: string;
  refreshToken: string | null;
  userId: string;
  businessId: string;
  role: null;
  principalType: "SUPPLIER_PORTAL" | "CUSTOMER_PORTAL";
}

const PORTAL_ENDPOINT: Record<PortalKind, string> = {
  supplier: "/supplier-portal/auth/login",
  customer: "/customer-portal/auth/login",
};

const PORTAL_LANDING: Record<PortalKind, string> = {
  supplier: "/supplier/dashboard",
  customer: "/customer/dashboard",
};

export default function PortalLoginPage() {
  const [portal, setPortal] = useState<PortalKind>("supplier");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((s) => s.setAuth);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post<PortalLoginResponse>(
        PORTAL_ENDPOINT[portal],
        { email, password },
      );
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? null,
        userId: data.userId,
        businessId: data.businessId,
        role: null,
        principalType: data.principalType,
      });

      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? PORTAL_LANDING[portal], { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          setError("Invalid email or password.");
        } else if (!err.response) {
          setError("Cannot reach server.");
        } else {
          setError(err.response.data?.message || "Login failed.");
        }
      } else {
        setError("Login failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg)">
      <form
        onSubmit={onSubmit}
        className="bg-(--color-surface) p-8 rounded-xl shadow-lg w-full max-w-md"
        noValidate
      >
        <h1 className="text-2xl font-bold mb-2 text-center">
          {portal === "supplier"
            ? "Supplier Portal Sign In"
            : "Customer Portal Sign In"}
        </h1>
        <p className="text-sm text-gray-500 mb-4 text-center">
          {portal === "supplier" ? "For suppliers only" : "For customers only"}
        </p>

        {/* Supplier / Customer Toggle */}
        <div className="flex gap-2 mb-4">
          <Button
            type="button"
            variant={portal === "supplier" ? "primary" : "ghost"}
            onClick={() => setPortal("supplier")}
            className="flex-1"
          >
            Supplier
          </Button>
          <Button
            type="button"
            variant={portal === "customer" ? "primary" : "ghost"}
            onClick={() => setPortal("customer")}
            className="flex-1"
          >
            Customer
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm"
          >
            {error}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" loading={loading} className="w-full">
          Sign In
        </Button>

        <div className="text-center mt-4 text-sm space-y-2">
          <div>
            <Link to="/forgot-password" className="text-orange hover:underline">
              Forgot password?
            </Link>
          </div>
          <div>
            <Link to="/login" className="text-orange hover:underline">
              ← Business login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
