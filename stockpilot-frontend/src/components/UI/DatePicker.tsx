import React, { useId } from 'react';

export interface DatePickerProps {
  label?: string;
  error?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  error,
  hint,
  value,
  onChange,
  min,
  max,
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
        type="date"
        value={value}
        min={min}
        max={max}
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

export default DatePicker;

