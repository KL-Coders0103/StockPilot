import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

export interface SupplierPO {
  id: string;
  poNumber: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  deliveryDate?: string | null;
}

export interface SupplierInvoice {
  id: string;
  poNumber?: string;
  invoiceNumber: string;
  amount: number;
  fileUrl?: string;
  createdAt: string;
}

export function useSupplierPurchaseOrders() {
  const [orders, setOrders] = useState<SupplierPO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await api.get('/supplier-portal/purchase-orders');
      const data = res.data?.data ?? res.data ?? [];
      setOrders(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load purchase orders'));
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/supplier-portal/purchase-orders');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setOrders(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load purchase orders'));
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

export function useSupplierInvoices() {
  const [invoices, setInvoices] = useState<SupplierInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInvoices = useCallback(async () => {
    try {
      const res = await api.get('/supplier-portal/invoices');
      const data = res.data?.data ?? res.data ?? [];
      setInvoices(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load invoices'));
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/supplier-portal/invoices');
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setInvoices(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load invoices'));
          setInvoices([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { invoices, loading, error, refetch: fetchInvoices };
}

export async function acknowledgePurchaseOrder(id: string): Promise<void> {
  await api.post(`/supplier-portal/purchase-orders/${id}/acknowledge`);
}

export async function updateDeliveryDate(
  id: string,
  deliveryDate: string
): Promise<void> {
  await api.post(`/supplier-portal/purchase-orders/${id}/delivery-update`, {
    deliveryDate,
  });
}

export async function uploadSupplierInvoice(payload: {
  poId: string;
  invoiceNumber: string;
  amount: number;
  file: File;
}): Promise<void> {
  const formData = new FormData();
  formData.append('poId', payload.poId);
  formData.append('invoiceNumber', payload.invoiceNumber);
  formData.append('amount', String(payload.amount));
  formData.append('file', payload.file);
  await api.post('/supplier-portal/invoices/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}