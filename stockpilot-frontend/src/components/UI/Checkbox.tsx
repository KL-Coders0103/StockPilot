// frontend/src/components/ui/Checkbox.tsx
import React, { forwardRef, useId } from "react";

export interface CheckboxProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  error?: string;
  hint?: string;
  indeterminate?: boolean;
}

/**
 * Accessible checkbox with label.
 * Supports indeterminate state via ref (for "select all" tables).
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      error,
      hint,
      indeterminate = false,
      id,
      className = "",
      disabled,
      ...rest
    },
    ref,
  ) {
    const autoId = useId();
    const cbId = id ?? autoId;
    const errorId = `${cbId}-error`;
    const hintId = `${cbId}-hint`;

    const innerRef = React.useRef<HTMLInputElement | null>(null);

    // Merge forwarded ref with inner ref
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    return (
      <div className={`sp-checkbox ${className}`}>
        <label htmlFor={cbId} className="sp-checkbox__label">
          <input
            ref={innerRef}
            id={cbId}
            type="checkbox"
            className="sp-checkbox__input"
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [error ? errorId : null, hint ? hintId : null]
                .filter(Boolean)
                .join(" ") || undefined
            }
            disabled={disabled}
            {...rest}
          />
          {label && <span className="sp-checkbox__text">{label}</span>}
        </label>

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
  },
);

export default Checkbox;
