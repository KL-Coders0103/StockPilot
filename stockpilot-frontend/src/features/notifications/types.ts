export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'LOW_STOCK' | 'EXPIRY' | 'PURCHASE' | 'SYSTEM';
  isRead: boolean;
  createdAt: string;
}

export interface NotificationPreferences {
  lowStockAlerts: boolean;
  expiryAlerts: boolean;
  purchaseAlerts: boolean;
  emailNotifications: boolean;
}