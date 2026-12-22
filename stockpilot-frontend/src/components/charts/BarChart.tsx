import React from 'react';
import type { ChartDataset } from './LineChart';

export interface BarChartProps {
  labels: string[];
  datasets: ChartDataset[];
  height?: number;
  className?: string;
}

const DEFAULT_COLORS = ['#ff6a00', '#2563eb', '#16a34a', '#a855f7', '#d97706'];

export const BarChart: React.FC<BarChartProps> = ({
  labels,
  datasets,
  height = 220,
  className = '',
}) => {
  const width = 560;
  const pad = { top: 16, right: 20, bottom: 32, left: 40 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const allValues = datasets.flatMap((d) => d.data);
  const maxVal = Math.max(1, ...allValues);
  const groupW = labels.length > 0 ? innerW / labels.length : innerW;
  const barW = Math.max(8, (groupW * 0.7) / Math.max(1, datasets.length));

  return (
    <div className={`sp-chart ${className}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Bar chart">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = pad.top + innerH * (1 - t);
          return (
            <g key={t}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="var(--color-border)" strokeWidth="1" />
              <text x={pad.left - 6} y={y + 4} textAnchor="end" fontSize="10" fill="var(--color-text-muted)">
                {Math.round(maxVal * t)}
              </text>
            </g>
          );
        })}

        {labels.map((label, li) => {
          const groupX = pad.left + li * groupW;
          const totalBarsW = barW * datasets.length;
          const startX = groupX + (groupW - totalBarsW) / 2;

          return (
            <g key={`${label}-${li}`}>
              {datasets.map((ds, di) => {
                const value = ds.data[li] ?? 0;
                const barH = (Math.max(0, value) / maxVal) * innerH;
                const x = startX + di * barW;
                const y = pad.top + innerH - barH;
                const color = ds.color ?? DEFAULT_COLORS[di % DEFAULT_COLORS.length];

                return (
                  <rect key={ds.label} x={x} y={y} width={Math.max(2, barW - 2)} height={barH} rx="3" fill={color}>
                    <title>{`${ds.label} (${label}): ${value}`}</title>
                  </rect>
                );
              })}
              <text x={groupX + groupW / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">
                {label}
              </text>
            </g>
          );
        })}
      </svg>

      {datasets.length > 0 && (
        <div className="sp-chart__legend">
          {datasets.map((ds, di) => (
            <span key={ds.label} className="sp-chart__legend-item">
              <span className="sp-chart__swatch" style={{ backgroundColor: ds.color ?? DEFAULT_COLORS[di % DEFAULT_COLORS.length] }} />
              {ds.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default BarChart;
