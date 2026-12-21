import React from 'react';
import type { ChartDataset } from './LineChart';

export interface PieChartProps {
  labels: string[];
  datasets: ChartDataset[];
  size?: number;
  className?: string;
}

const DEFAULT_COLORS = ['#ff6a00', '#2563eb', '#16a34a', '#a855f7', '#d97706', '#dc2626', '#0d9488'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export const PieChart: React.FC<PieChartProps> = ({
  labels,
  datasets,
  size = 200,
  className = '',
}) => {
  const values = datasets[0]?.data ?? [];
  const total = values.reduce((sum, v) => sum + Math.max(0, v), 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;

  const slices = values.reduce<Array<{ label: string; value: number; start: number; end: number; color: string }>>(
    (acc, v, idx) => {
      const prevEnd = acc.length > 0 ? acc[acc.length - 1].end : 0;
      const angle = total > 0 ? (Math.max(0, v) / total) * 360 : 0;
      acc.push({
        label: labels[idx] ?? `Item ${idx + 1}`,
        value: v,
        start: prevEnd,
        end: prevEnd + angle,
        color: DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
      });
      return acc;
    },
    [],
  );

  return (
    <div className={`sp-chart flex flex-col sm:flex-row items-center gap-6 ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Pie chart">
        {total === 0 ? (
          <circle cx={cx} cy={cy} r={r} fill="var(--color-surface-2)" stroke="var(--color-border)" />
        ) : slices.filter((s) => s.value > 0).length === 1 ? (
          <circle cx={cx} cy={cy} r={r} fill={slices.find((s) => s.value > 0)?.color ?? DEFAULT_COLORS[0]}>
            <title>{`${slices.find((s) => s.value > 0)?.label}: ${total}`}</title>
          </circle>
        ) : (
          slices.map((s) =>
            s.end > s.start ? (
              <path key={s.label} d={describeArc(cx, cy, r, s.start, s.end)} fill={s.color}>
                <title>{`${s.label}: ${s.value} (${Math.round((s.value / total) * 100)}%)`}</title>
              </path>
            ) : null,
          )
        )}
      </svg>

      <div className="sp-chart__legend flex-col mt-0!">
        {slices.map((s) => (
          <span key={s.label} className="sp-chart__legend-item">
            <span className="sp-chart__swatch" style={{ backgroundColor: s.color }} />
            <span>
              {s.label}: <b>{s.value}</b>
              {total > 0 ? ` (${Math.round((s.value / total) * 100)}%)` : ''}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default PieChart;

