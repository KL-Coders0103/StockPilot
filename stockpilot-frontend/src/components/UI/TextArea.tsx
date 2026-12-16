// frontend/src/components/ui/TextArea.tsx
import React, { forwardRef, useId } from 'react';

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  fullWidth?: boolean;
  showCount?: boolean;
}

/**
 * Multi-line text input with optional character counter.
 * Uses native maxLength + optional visual counter.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      label,
      error,
      hint,
      required,
      fullWidth = true,
      showCount = false,
      maxLength,
      id,
      className = '',
      value,
      disabled,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const areaId = id ?? autoId;
    const errorId = `${areaId}-error`;
    const hintId = `${areaId}-hint`;

    const length = typeof value === 'string' ? value.length : 0;

    return (
      <div className={`sp-field ${fullWidth ? 'sp-field--full' : ''} ${className}`}>
        {label && (
          <label htmlFor={areaId} className="sp-field__label">
            {label}
            {required && <span className="sp-field__required" aria-hidden="true"> *</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={areaId}
          className={`sp-textarea ${error ? 'sp-textarea--error' : ''}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [error ? errorId : null, hint ? hintId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-required={required || undefined}
          maxLength={maxLength}
          value={value}
          disabled={disabled}
          {...rest}
        />

        <div className="sp-field__meta">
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
          {showCount && maxLength && (
            <span
              className={`sp-field__count ${
                length >= maxLength ? 'sp-field__count--limit' : ''
              }`}
              aria-live="polite"
            >
              {length}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);

export default TextArea;