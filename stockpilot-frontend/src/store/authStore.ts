import { create } from 'zustand';

export type Role = 'SUPER_ADMIN' | 'OWNER' | 'MANAGER' | 'INVENTORY_STAFF' | 'CASHIER';
export type PrincipalType = 'BUSINESS_MEMBER' | 'SUPPLIER_PORTAL' | 'CUSTOMER_PORTAL';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  businessId: string | null;
  role: Role | null;
  principalType: PrincipalType | null;
  setAuth: (data: Partial<AuthState>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  accessToken: localStorage.getItem('accessToken'),
  refreshToken: localStorage.getItem('refreshToken'),
  userId: localStorage.getItem('userId'),
  businessId: localStorage.getItem('businessId'),
  role: localStorage.getItem('role') as Role | null,
  principalType: localStorage.getItem('principalType') as PrincipalType | null,
  setAuth: (data) => {
    if (data.accessToken) localStorage.setItem('accessToken', data.accessToken);
    if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
    if (data.userId) localStorage.setItem('userId', data.userId);
    if (data.businessId) localStorage.setItem('businessId', data.businessId);
    if (data.role) localStorage.setItem('role', data.role);
    if (data.principalType) localStorage.setItem('principalType', data.principalType);
    set(data);
  },
  logout: () => {
    localStorage.clear();
    set({
      accessToken: null, refreshToken: null, userId: null,
      businessId: null, role: null, principalType: null,
    });
  },
}));