import React from 'react';

export interface ChartDataset {
  label: string;
  data: number[];
  color?: string;
}

export interface LineChartProps {
  labels: string[];
  datasets: ChartDataset[];
  height?: number;
  className?: string;
}

const DEFAULT_COLORS = ['#ff6a00', '#2563eb', '#16a34a', '#a855f7', '#d97706'];

export const LineChart: React.FC<LineChartProps> = ({
  labels,
  datasets,
  height = 220,
  className = '',
}) => {
  const width = 560;
  const pad = { top: 16, right: 20, bottom: 28, left: 40 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const allValues = datasets.flatMap((d) => d.data);
  const maxVal = Math.max(1, ...allValues);
  const xFor = (i: number) =>
    labels.length <= 1 ? pad.left + innerW / 2 : pad.left + (i / (labels.length - 1)) * innerW;
  const yFor = (v: number) => pad.top + innerH - (v / maxVal) * innerH;

  return (
    <div className={`sp-chart ${className}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Line chart">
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

        {labels.map((label, i) => (
          <text key={`${label}-${i}`} x={xFor(i)} y={height - 8} textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">
            {label}
          </text>
        ))}

        {datasets.map((ds, di) => {
          const color = ds.color ?? DEFAULT_COLORS[di % DEFAULT_COLORS.length];
          const points = ds.data.map((v, i) => `${xFor(i)},${yFor(v)}`).join(' ');
          return (
            <g key={ds.label}>
              <polyline fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={points} />
              {ds.data.map((v, i) => (
                <circle key={i} cx={xFor(i)} cy={yFor(v)} r="3.5" fill={color}>
                  <title>{`${ds.label} (${labels[i] ?? i}): ${v}`}</title>
                </circle>
              ))}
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

export default LineChart;
