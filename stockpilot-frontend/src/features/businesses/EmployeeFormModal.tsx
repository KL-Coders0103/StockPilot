// frontend/src/features/businesses/EmployeeFormModal.tsx
import { useState } from "react";
import Modal from "../../components/UI/Modal";
import Input from "../../components/UI/Input";
import Select from "../../components/UI/Select";
import Button from "../../components/UI/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/UI/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import { useBranches } from "./useBranches";
import type { Employee } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  employee?: Employee | null;
}

export default function EmployeeFormModal({
  open,
  onClose,
  onSaved,
  employee,
}: Props) {
  const toast = useToast();
  const { branches } = useBranches();
  const [form, setForm] = useState({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    phone: employee?.phone ?? "",
    role: employee?.role ?? "CASHIER",
    branchId: employee?.branchId ?? "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, branchId: form.branchId || null };
      if (employee) await api.put(`/employees/${employee.id}`, payload);
      else await api.post("/employees", payload);
      toast.success(employee ? "Employee updated" : "Employee added");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error(
        "Failed",
        getErrorMessage(
          err,
          "Employee API not ready. Backend /employees endpoint missing.",
        ),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={employee ? "Edit Employee" : "Add Employee"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={form.name}
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Email"
          type="email"
          value={form.email}
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          label="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <Select
          label="Role"
          value={form.role}
          required
          options={[
            { value: "MANAGER", label: "Manager" },
            { value: "INVENTORY_STAFF", label: "Inventory Staff" },
            { value: "CASHIER", label: "Cashier" },
          ]}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value as Employee["role"] })
          }
        />
        <Select
          label="Branch"
          value={form.branchId}
          options={[
            { value: "", label: "Unassigned" },
            ...branches.map((b) => ({
              value: b.id,
              label: `${b.name} (${b.code})`,
            })),
          ]}
          onChange={(e) => setForm({ ...form, branchId: e.target.value })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Employee
          </Button>
        </div>
      </form>
    </Modal>
  );
}
