import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

export interface CustomerOrder {
  id: string;
  invoiceNumber: string;
  total: number;
  paymentStatus: string;
  createdAt: string;
}

export interface LoyaltyBalance {
  pointsBalance: number;
  history?: Array<{
    id: string;
    points: number;
    reason: string;
    createdAt: string;
  }>;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  status?: string;
}

export interface CustomerNotification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export function useCustomerOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await api.get('/customer-portal/orders');
      const data = res.data?.data ?? res.data ?? [];
      setOrders(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load your orders'));
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/customer-portal/orders');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setOrders(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load your orders'));
          setOrders([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { orders, loading, error, refetch: fetchOrders };
}

export function useCustomerLoyalty() {
  const [loyalty, setLoyalty] = useState<LoyaltyBalance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLoyalty = useCallback(async () => {
    try {
      const res = await api.get('/customer-portal/loyalty');
      setLoyalty(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load loyalty balance'));
      setLoyalty(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/customer-portal/loyalty');
        if (!cancelled) {
          setLoyalty(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load loyalty balance'));
          setLoyalty(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { loyalty, loading, error, refetch: fetchLoyalty };
}

export function useCustomerProfile() {
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    try {
      const res = await api.get('/customer-portal/profile');
      setProfile(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load profile'));
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/customer-portal/profile');
        if (!cancelled) {
          setProfile(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load profile'));
          setProfile(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { profile, loading, error, refetch: fetchProfile };
}

export function useCustomerNotifications() {
  const [items, setItems] = useState<CustomerNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      const res = await api.get('/customer-portal/notifications');
      const data = res.data?.data ?? res.data ?? [];
      setItems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load notifications'));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/customer-portal/notifications');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setItems(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load notifications'));
          setItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { items, loading, error, refetch: fetchItems };
}

export async function redeemLoyaltyPoints(points: number): Promise<void> {
  await api.post('/customer-portal/loyalty/redeem', { points });
}

export async function updateCustomerProfile(payload: {
  name: string;
  phone?: string;
}): Promise<void> {
  await api.put('/customer-portal/profile', payload);
}