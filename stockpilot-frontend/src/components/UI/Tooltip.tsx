import React, { useState } from 'react';

export interface TooltipProps {
  text: string;
  position?: 'top' | 'bottom';
  children: React.ReactNode;
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  text,
  position = 'top',
  children,
  className = '',
}) => {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={`sp-tooltip-wrap ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && text && (
        <span
          role="tooltip"
          className={`sp-tooltip ${position === 'bottom' ? 'sp-tooltip--bottom' : ''}`}
        >
          {text}
        </span>
      )}
    </span>
  );
};

export default Tooltip;

