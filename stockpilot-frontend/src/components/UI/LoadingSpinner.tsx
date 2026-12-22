import React from 'react';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'sm',
  label = 'Loading',
  className = '',
}) => (
  <span
    role="status"
    aria-label={label}
    className={`sp-spinner sp-spinner--${size} ${className}`}
  />
);

export default LoadingSpinner;

