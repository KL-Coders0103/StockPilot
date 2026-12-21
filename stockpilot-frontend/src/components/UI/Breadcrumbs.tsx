import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => (
  <nav className={`sp-breadcrumbs ${className}`} aria-label="Breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={`${item.label}-${idx}`}>
          {idx > 0 && (
            <ChevronRight size={14} className="sp-breadcrumbs__sep" aria-hidden="true" />
          )}
          {item.to && !isLast ? (
            <Link to={item.to} className="sp-breadcrumbs__link">
              {item.label}
            </Link>
          ) : (
            <span className="sp-breadcrumbs__current" aria-current={isLast ? 'page' : undefined}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);

export default Breadcrumbs;

