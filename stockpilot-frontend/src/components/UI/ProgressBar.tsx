import React from 'react';

export interface ProgressBarProps {
  value: number;
  label?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  showPercent?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  variant = 'primary',
  showPercent = true,
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));

  return (
    <div className={`sp-progress ${className}`}>
      {(label || showPercent) && (
        <div className="sp-progress__meta">
          <span>{label ?? ''}</span>
          {showPercent && <span>{Math.round(clamped)}%</span>}
        </div>
      )}
      <div
        className="sp-progress__track"
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`sp-progress__bar ${variant !== 'primary' ? `sp-progress__bar--${variant}` : ''}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;

