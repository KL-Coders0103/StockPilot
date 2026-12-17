import React, { forwardRef, useId } from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;        
  required?: boolean;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    hint,
    required,
    fullWidth = true,
    id,
    className = '',
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={`sp-field ${fullWidth ? 'sp-field--full' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="sp-field__label">
          {label}
          {required && (
            <span className="sp-field__required" aria-hidden="true"> *</span>
          )}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        className={`sp-input ${error ? 'sp-input--error' : ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [error ? errorId : null, hint ? hintId : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
        aria-required={required || undefined}
        {...rest}
      />

      {error && (
        <p id={errorId} className="sp-field__error" role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={hintId} className="sp-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Input;