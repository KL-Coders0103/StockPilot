import React from 'react';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  backButton?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title, subtitle, actions, backButton, className = '',
}) => (
  <header className={`sp-page-header ${className}`}>
    <div className="sp-page-header__left">
      {backButton && <div>{backButton}</div>}
      <div>
        <h1 className="sp-page-header__title">{title}</h1>
        {subtitle && <p className="sp-page-header__subtitle">{subtitle}</p>}
      </div>
    </div>
    {actions && <div className="sp-page-header__actions">{actions}</div>}
  </header>
);

export default PageHeader;