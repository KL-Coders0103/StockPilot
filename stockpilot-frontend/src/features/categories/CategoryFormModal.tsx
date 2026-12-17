import { useState } from "react";
import Modal from "../../components/UI/Modal";
import Input from "../../components/UI/Input";
import TextArea from "../../components/UI/TextArea";
import Button from "../../components/UI/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/UI/ToastContext";
import type { Category } from "./useCategories";
import { getErrorMessage } from "../../utils/errorHelper";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  category?: Category | null;
}

export default function CategoryFormModal({
  open,
  onClose,
  onSaved,
  category,
}: Props) {
  const toast = useToast();
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (category)
        await api.put(`/categories/${category.id}`, { name, description });
      else await api.patch("/categories", { name, description });
      toast.success("Category saved");
      onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={category ? "Edit Category" : "New Category"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextArea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
