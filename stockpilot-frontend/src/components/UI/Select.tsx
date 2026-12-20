import React, { forwardRef, useId } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, hint, options, placeholder, required, fullWidth = true, id, className = '', disabled, ...rest },
  ref
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-hint`;

  return (
    <div className={`sp-field ${fullWidth ? 'sp-field--full' : ''} ${className}`}>
      {label && (
        <label htmlFor={selectId} className="sp-field__label">
          {label}
          {required && <span className="sp-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={`sp-select ${error ? 'sp-select--error' : ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
        aria-required={required || undefined}
        disabled={disabled}
        {...rest}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>{opt.label}</option>
        ))}
      </select>
      {error && <p id={errorId} className="sp-field__error" role="alert">{error}</p>}
      {!error && hint && <p id={hintId} className="sp-field__hint">{hint}</p>}
    </div>
  );
});

export default Select;