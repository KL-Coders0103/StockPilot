// frontend/src/components/ui/Badge.tsx
import React from 'react';

export type BadgeVariant =
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'purple';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

/**
 * Status pill. Uses semantic color tokens (define in styles/tokens).
 * `dot` adds a leading status indicator dot for at-a-glance scanning.
 */
export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  className = '',
  ...rest
}) => {
  return (
    <span
      className={`sp-badge sp-badge--${variant} sp-badge--${size} ${className}`}
      {...rest}
    >
      {dot && <span className={`sp-badge__dot sp-badge__dot--${variant}`} aria-hidden="true" />}
      {children}
    </span>
  );
};

export default Badge;