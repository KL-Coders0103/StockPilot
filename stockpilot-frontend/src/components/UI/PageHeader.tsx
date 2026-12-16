// frontend/src/components/ui/PageHeader.tsx
import React from "react";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  backButton?: React.ReactNode;
  className?: string;
}

/**
 * Standard page header used across all portals.
 * Sticky-friendly: keeps actions visible while scrolling long tables.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  actions,
  backButton,
  className = "",
}) => {
  return (
    <header className={`sp-page-header ${className}`}>
      <div className="sp-page-header__left">
        {backButton && <div className="sp-page-header__back">{backButton}</div>}
        <div>
          <h1 className="sp-page-header__title">{title}</h1>
          {subtitle && <p className="sp-page-header__subtitle">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="sp-page-header__actions">{actions}</div>}
    </header>
  );
};

export default PageHeader;
