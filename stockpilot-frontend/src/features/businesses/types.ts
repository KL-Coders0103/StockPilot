// frontend/src/features/businesses/types.ts
export interface Branch {
  id: string;
  name: string;
  code: string;
  address?: string | null;
  phone?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Employee {
  id: string;
  memberId: string;
  name: string;
  email: string;
  phone?: string | null;
  role: 'OWNER' | 'MANAGER' | 'INVENTORY_STAFF' | 'CASHIER';
  branchId?: string | null;
  branchName?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
}