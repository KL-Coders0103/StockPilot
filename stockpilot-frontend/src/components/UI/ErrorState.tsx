import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from './Button';

export interface ErrorStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  icon,
  title = 'Something went wrong',
  description = 'Unable to load this information. Please try again.',
  retryLabel = 'Retry',
  onRetry,
  className = '',
}) => (
  <div className={`sp-empty-state ${className}`} role="alert">
    <div className="sp-empty-state__icon text-red-500">
      {icon ?? <AlertTriangle size={36} />}
    </div>
    <h3 className="sp-empty-state__title">{title}</h3>
    {description && <p className="sp-empty-state__description">{description}</p>}
    {onRetry && (
      <div className="sp-empty-state__action">
        <Button onClick={onRetry}>{retryLabel}</Button>
      </div>
    )}
  </div>
);

export default ErrorState;

