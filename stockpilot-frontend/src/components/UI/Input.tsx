import React, { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    hint,
    required,
    fullWidth = true,
    leftIcon,
    rightIcon,
    id,
    type = "text",
    className = "",
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  // Show/hide state for password fields
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div
      className={`sp-field ${fullWidth ? "sp-field--full" : ""} ${className}`}
    >
      {label && (
        <label htmlFor={inputId} className="sp-field__label">
          {label}
          {required && (
            <span className="sp-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}

      <div className="sp-input-wrap relative">
        {leftIcon && (
          <span className="sp-input__icon sp-input__icon--left">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          className={`sp-input ${error ? "sp-input--error" : ""} ${
            leftIcon ? "sp-input--with-left-icon" : ""
          } ${rightIcon || isPassword ? "sp-input--with-right-icon" : ""}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [error ? errorId : null, hint ? hintId : null]
              .filter(Boolean)
              .join(" ") || undefined
          }
          aria-required={required || undefined}
          {...rest}
        />

        {/* Password toggle button */}
        {isPassword && (
          <button
            type="button"
            className="sp-input__icon sp-input__icon--right"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

        {/* Custom right icon (non-password) */}
        {!isPassword && rightIcon && (
          <span className="sp-input__icon sp-input__icon--right">
            {rightIcon}
          </span>
        )}
      </div>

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
