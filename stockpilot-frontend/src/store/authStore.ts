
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
  hydrated: boolean;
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
  hydrated: true,

  setAuth: (data) => {
    // Overwrite all fields so stale data from previous login never persists
    const next = {
      accessToken: data.accessToken ?? null,
      refreshToken: data.refreshToken ?? null,
      userId: data.userId ?? null,
      businessId: data.businessId ?? null,
      role: (data.role ?? null) as Role | null,
      principalType: (data.principalType ?? null) as PrincipalType | null,
    };
    if (next.accessToken) localStorage.setItem('accessToken', next.accessToken);
    else localStorage.removeItem('accessToken');
    if (next.refreshToken) localStorage.setItem('refreshToken', next.refreshToken);
    else localStorage.removeItem('refreshToken');
    if (next.userId) localStorage.setItem('userId', next.userId);
    else localStorage.removeItem('userId');
    if (next.businessId) localStorage.setItem('businessId', next.businessId);
    else localStorage.removeItem('businessId');
    if (next.role) localStorage.setItem('role', next.role);
    else localStorage.removeItem('role');
    if (next.principalType) localStorage.setItem('principalType', next.principalType);
    else localStorage.removeItem('principalType');
    set(next);
  },

  logout: () => {
    localStorage.clear();
    set({
      accessToken: null,
      refreshToken: null,
      userId: null,
      businessId: null,
      role: null,
      principalType: null,
    });
  },
}));

/** Where each portal/role should land after login. */
export function defaultLandingFor(
  principalType: PrincipalType | null,
  role: Role | null
): string {
  if (principalType === 'SUPPLIER_PORTAL') return '/supplier/dashboard';
  if (principalType === 'CUSTOMER_PORTAL') return '/customer/dashboard';
  switch (role) {
    case 'SUPER_ADMIN':
      return '/platform-admin/dashboard';
    case 'OWNER':
      return '/owner/dashboard';
    case 'MANAGER':
      return '/manager/dashboard';
    case 'INVENTORY_STAFF':
      return '/inventory/dashboard';
    case 'CASHIER':
      return '/pos/new-sale';
    default:
      return '/login';
  }
}