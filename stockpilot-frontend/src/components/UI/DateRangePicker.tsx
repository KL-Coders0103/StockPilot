import React from 'react';
import DatePicker from './DatePicker';

export interface DateRange {
  from: string;
  to: string;
}

export interface DateRangePickerProps {
  from: string;
  to: string;
  onChange: (range: DateRange) => void;
  fromLabel?: string;
  toLabel?: string;
  error?: string;
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  from,
  to,
  onChange,
  fromLabel = 'From date',
  toLabel = 'To date',
  error,
  className = '',
}) => (
  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`}>
    <DatePicker
      label={fromLabel}
      value={from}
      max={to || undefined}
      onChange={(nextFrom) => onChange({ from: nextFrom, to })}
      className="mb-0"
    />
    <DatePicker
      label={toLabel}
      value={to}
      min={from || undefined}
      onChange={(nextTo) => onChange({ from, to: nextTo })}
      error={error}
      className="mb-0"
    />
  </div>
);

export default DateRangePicker;

