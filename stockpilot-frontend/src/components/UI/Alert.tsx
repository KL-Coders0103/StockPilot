import React from 'react';

export type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  children: React.ReactNode;
}

export default function Alert({ variant = 'info', children }: AlertProps) {
  return (
    <div role="alert" className={`sp-alert sp-alert--${variant}`}>
      {children}
    </div>
  );
}