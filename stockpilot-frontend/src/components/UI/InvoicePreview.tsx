import React from 'react';
import MoneyDisplay from './MoneyDisplay';

export interface InvoicePreviewLine {
  name: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
  total: number;
}

export interface InvoicePreviewProps {
  invoiceNumber: string;
  date: string;
  sellerName?: string;
  customerName?: string | null;
  currencyCode?: string;
  lines: InvoicePreviewLine[];
  subtotal: number;
  discount?: number;
  tax?: number;
  total: number;
  notes?: string;
  className?: string;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({
  invoiceNumber,
  date,
  sellerName = 'StockPilot Business',
  customerName,
  currencyCode = 'INR',
  lines,
  subtotal,
  discount = 0,
  tax = 0,
  total,
  notes,
  className = '',
}) => (
  <div className={`sp-invoice ${className}`}>
    <div className="flex flex-wrap justify-between gap-4 border-b border-(--color-border) pb-4">
      <div>
        <h2 className="text-xl font-bold">{sellerName}</h2>
        <p className="text-xs text-(--color-text-muted)">Tax Invoice</p>
      </div>
      <div className="text-right text-sm">
        <div className="font-semibold">Invoice #{invoiceNumber}</div>
        <div className="text-(--color-text-muted)">
          {new Date(date).toLocaleDateString()}
        </div>
        {customerName && (
          <div className="mt-1">Bill to: {customerName}</div>
        )}
      </div>
    </div>

    <table className="sp-invoice__table">
      <thead>
        <tr>
          <th style={{ textAlign: 'left' }}>Item</th>
          <th style={{ textAlign: 'right' }}>Qty</th>
          <th style={{ textAlign: 'right' }}>Unit Price</th>
          <th style={{ textAlign: 'right' }}>Tax %</th>
          <th style={{ textAlign: 'right' }}>Amount</th>
        </tr>
      </thead>
      <tbody>
        {lines.map((line, i) => (
          <tr key={`${line.name}-${i}`}>
            <td>{line.name}</td>
            <td style={{ textAlign: 'right' }}>{line.quantity}</td>
            <td style={{ textAlign: 'right' }}>
              <MoneyDisplay amount={line.unitPrice} currencyCode={currencyCode} />
            </td>
            <td style={{ textAlign: 'right' }}>{line.taxRate ?? 0}%</td>
            <td style={{ textAlign: 'right' }}>
              <MoneyDisplay amount={line.total} currencyCode={currencyCode} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="ml-auto max-w-xs space-y-1 text-sm">
      <div className="flex justify-between">
        <span className="text-(--color-text-muted)">Subtotal</span>
        <MoneyDisplay amount={subtotal} currencyCode={currencyCode} />
      </div>
      {discount > 0 && (
        <div className="flex justify-between">
          <span className="text-(--color-text-muted)">Discount</span>
          <span>-<MoneyDisplay amount={discount} currencyCode={currencyCode} /></span>
        </div>
      )}
      <div className="flex justify-between">
        <span className="text-(--color-text-muted)">Tax</span>
        <MoneyDisplay amount={tax} currencyCode={currencyCode} />
      </div>
      <div className="flex justify-between font-bold text-base border-t border-(--color-border) pt-2 mt-2">
        <span>Total</span>
        <MoneyDisplay amount={total} currencyCode={currencyCode} />
      </div>
    </div>

    {notes && (
      <p className="text-xs text-(--color-text-muted) mt-6 border-t border-(--color-border) pt-3">
        {notes}
      </p>
    )}
  </div>
);

export default InvoicePreview;

