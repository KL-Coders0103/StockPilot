// frontend/src/components/ui/EmptyState.tsx
import React from "react";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Friendly empty state with icon, copy and optional CTA.
 * Used inside DataTable or standalone for empty pages.
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => {
  return (
    <div className={`sp-empty-state ${className}`} role="status">
      {icon && (
        <div className="sp-empty-state__icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="sp-empty-state__title">{title}</h3>
      {description && (
        <p className="sp-empty-state__description">{description}</p>
      )}
      {action && <div className="sp-empty-state__action">{action}</div>}
    </div>
  );
};

export default EmptyState;
