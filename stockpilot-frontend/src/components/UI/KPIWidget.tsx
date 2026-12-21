import React from 'react';
import Badge, { type BadgeVariant } from './Badge';

export interface KPIWidgetProps {
  title: string;
  value: React.ReactNode;
  delta?: string;
  deltaVariant?: BadgeVariant;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const KPIWidget: React.FC<KPIWidgetProps> = ({
  title,
  value,
  delta,
  deltaVariant = 'neutral',
  subtitle,
  icon,
  className = '',
}) => (
  <div className={`sp-kpi ${className}`}>
    <div className="sp-kpi__top">
      <span className="sp-kpi__title">{title}</span>
      {icon && <span className="sp-kpi__icon" aria-hidden="true">{icon}</span>}
    </div>
    <div className="sp-kpi__value">{value}</div>
    {(delta || subtitle) && (
      <div className="sp-kpi__footer">
        {delta && <Badge variant={deltaVariant} size="sm">{delta}</Badge>}
        {subtitle && <span>{subtitle}</span>}
      </div>
    )}
  </div>
);

export default KPIWidget;

