import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import Alert from "../../components/ui/Alert";

const BUSINESS_TYPES = [
  { value: "GROCERY", label: "Grocery / Kirana" },
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "CLOTHING", label: "Clothing / Apparel" },
  { value: "PHARMACY", label: "Pharmacy" },
  { value: "HARDWARE", label: "Hardware" },
  { value: "STATIONERY", label: "Stationery" },
  { value: "OTHER", label: "Other" },
];

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    businessName: "",
    businessType: "GROCERY",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        userId: data.userId,
        businessId: data.businessId,
        role: data.role,
        principalType: data.principalType,
      });
      navigate("/owner/dashboard", { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 409) {
          setError("An account with this email already exists.");
        } else if (!err.response) {
          setError("Cannot reach server. Check your connection.");
        } else {
          setError(err.response.data?.message || "Registration failed.");
        }
      } else {
        setError("Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) p-4">
      <div className="w-full max-w-md">
        <Card padding="lg">
          <PageHeader
            title="Create your business"
            subtitle="Start managing inventory in minutes"
            className="!mb-6 !pb-0 !border-0"
          />

          {error && <Alert variant="error">{error}</Alert>}

          <form onSubmit={onSubmit} className="space-y-1" noValidate>
            <Input
              label="Your Name"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={onChange}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={onChange}
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              hint="At least 8 characters"
              value={form.password}
              onChange={onChange}
              required
            />
            <Input
              label="Business Name"
              name="businessName"
              value={form.businessName}
              onChange={onChange}
              required
            />
            <Select
              label="Business Type"
              name="businessType"
              value={form.businessType}
              onChange={onChange}
              options={BUSINESS_TYPES}
              required
            />

            <Button type="submit" loading={loading} className="w-full mt-2">
              Create Account
            </Button>
          </form>

          <div className="text-center mt-6 text-sm">
            <Link to="/login" className="text-orange hover:underline">
              Already have an account? Sign in
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
