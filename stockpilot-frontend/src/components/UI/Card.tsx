// frontend/src/components/ui/Card.tsx
import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
}

/**
 * Surface container. `interactive` adds hover affordance for clickable cards.
 */
export const Card: React.FC<CardProps> = ({
  padding = "md",
  interactive = false,
  children,
  className = "",
  ...rest
}) => {
  return (
    <div
      className={`sp-card sp-card--pad-${padding} ${
        interactive ? "sp-card--interactive" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  action,
  className = "",
  ...rest
}) => (
  <div className={`sp-card__header ${className}`} {...rest}>
    <div>
      <h3 className="sp-card__title">{title}</h3>
      {subtitle && <p className="sp-card__subtitle">{subtitle}</p>}
    </div>
    {action && <div className="sp-card__action">{action}</div>}
  </div>
);

export const CardBody: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...rest
}) => (
  <div className={`sp-card__body ${className}`} {...rest}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...rest
}) => (
  <div className={`sp-card__footer ${className}`} {...rest}>
    {children}
  </div>
);

export default Card;
