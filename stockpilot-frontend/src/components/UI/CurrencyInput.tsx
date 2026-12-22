import React, { useId } from 'react';

export interface CurrencyInputProps {
  label?: string;
  error?: string;
  hint?: string;
  currencyCode?: string;
  value: string | number;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export const CurrencyInput: React.FC<CurrencyInputProps> = ({
  label,
  error,
  hint,
  currencyCode = 'INR',
  value,
  onChange,
  min = 0,
  max,
  step = '0.01',
  placeholder = '0.00',
  required,
  disabled,
  className = '',
}) => {
  const id = useId();
  const symbol = CURRENCY_SYMBOLS[currencyCode] ?? currencyCode;

  return (
    <div className={`sp-field sp-field--full ${className}`}>
      {label && (
        <label htmlFor={id} className="sp-field__label">
          {label}
          {required && <span className="sp-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className="sp-input-wrap">
        <span className="sp-input__icon sp-input__icon--left text-xs font-semibold">
          {symbol}
        </span>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className={`sp-input sp-input--with-left-icon ${error ? 'sp-input--error' : ''}`}
          aria-invalid={error ? true : undefined}
        />
      </div>
      {error && <p className="sp-field__error" role="alert">{error}</p>}
      {!error && hint && <p className="sp-field__hint">{hint}</p>}
    </div>
  );
};

export default CurrencyInput;

