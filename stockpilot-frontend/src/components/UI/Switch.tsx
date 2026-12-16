// frontend/src/components/ui/Switch.tsx
import React, { forwardRef, useId } from "react";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "role" |"size"
> {
  label?: string;
  hint?: string;
  size?: "sm" | "md";
}

/**
 * Toggle switch built on a native checkbox for accessibility.
 * Screen readers announce as checkbox; visual is a sliding switch.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, hint, size = "md", id, className = "", disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const swId = id ?? autoId;
  const hintId = `${swId}-hint`;

  return (
    <div className={`sp-switch sp-switch--${size} ${className}`}>
      <label htmlFor={swId} className="sp-switch__label">
        <input
          ref={ref}
          id={swId}
          type="checkbox"
          role="switch"
          className="sp-switch__input"
          aria-describedby={hint ? hintId : undefined}
          disabled={disabled}
          {...rest}
        />
        <span className="sp-switch__track" aria-hidden="true">
          <span className="sp-switch__thumb" />
        </span>
        {label && <span className="sp-switch__text">{label}</span>}
      </label>
      {hint && (
        <p id={hintId} className="sp-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Switch;
