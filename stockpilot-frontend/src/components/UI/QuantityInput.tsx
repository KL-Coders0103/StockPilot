import React, { useId } from 'react';

export interface QuantityInputProps {
  label?: string;
  error?: string;
  hint?: string;
  value: string | number;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: string | number;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export const QuantityInput: React.FC<QuantityInputProps> = ({
  label,
  error,
  hint,
  value,
  onChange,
  min = 0,
  max,
  step = '0.001',
  placeholder = '0',
  required,
  disabled,
  className = '',
}) => {
  const id = useId();

  return (
    <div className={`sp-field sp-field--full ${className}`}>
      {label && (
        <label htmlFor={id} className="sp-field__label">
          {label}
          {required && <span className="sp-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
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
        className={`sp-input ${error ? 'sp-input--error' : ''}`}
        aria-invalid={error ? true : undefined}
      />
      {error && <p className="sp-field__error" role="alert">{error}</p>}
      {!error && hint && <p className="sp-field__hint">{hint}</p>}
    </div>
  );
};

export default QuantityInput;

