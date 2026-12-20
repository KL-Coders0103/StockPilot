export interface Expense {
  id: string;
  category: string;
  amount: number;
  currencyCode?: string;
  description?: string | null;
  expenseDate?: string;
  status?: 'ACTIVE' | 'ARCHIVED';
}