'use client';

import React from 'react';

export interface RadarSeries {
  label: string;
  color: string;
  values: number[]; // 0-100 matching axes length
}

interface RadarChartProps {
  axes: string[];
  series: RadarSeries[];
  size?: number;
}

export function RadarChart({ axes, series, size = 280 }: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const count = axes.length;
  const rings = [25, 50, 75, 100];

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, value)) / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[300px] h-auto overflow-visible"
        role="img"
        aria-label="Model capability radar chart"
      >
        {/* Grid polygons */}
        {rings.map((ring) => {
          const pts = axes
            .map((_, i) => {
              const p = getPoint(i, ring);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth={1}
              strokeDasharray={ring === 100 ? undefined : '2 3'}
            />
          );
        })}

        {/* Radial spokes */}
        {axes.map((axis, i) => {
          const outer = getPoint(i, 100);
          const labelPt = getPoint(i, 124);
          return (
            <g key={axis}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(148,163,184,0.14)"
                strokeWidth={1}
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-300 text-[11px] font-medium"
              >
                {axis}
              </text>
            </g>
          );
        })}

        {/* Ring numeric labels on vertical spoke */}
        {[50, 75, 100].map((val) => {
          const pt = getPoint(0, val);
          return (
            <text
              key={val}
              x={pt.x + 6}
              y={pt.y + 3}
              className="fill-slate-500 text-[9px] font-mono tabular-nums"
            >
              {val}
            </text>
          );
        })}

        {/* Data polygons */}
        {series.map((s) => {
          const pts = s.values
            .map((v, i) => {
              const p = getPoint(i, v);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <g key={s.label}>
              <polygon
                points={pts}
                fill={s.color}
                fillOpacity={0.14}
                stroke={s.color}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              {s.values.map((v, i) => {
                const p = getPoint(i, v);
                return (
                  <circle
                    key={`${s.label}-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r={3.2}
                    fill="#070b12"
                    stroke={s.color}
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
        {series.map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: s.color }}
              aria-hidden="true"
            />
            <span className="font-medium whitespace-nowrap">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HorizontalBarProps {
  label: string;
  sublabel?: string;
  value: number;
  max?: number;
  color: string;
  highlight?: boolean;
  meta?: string;
}

export function HorizontalBar({
  label,
  sublabel,
  value,
  max = 100,
  color,
  highlight = false,
  meta,
}: HorizontalBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0 flex items-baseline gap-2">
          <span
            className={`text-sm truncate ${
              highlight ? 'text-white font-semibold' : 'text-slate-200 font-medium'
            }`}
          >
            {label}
          </span>
          {sublabel && (
            <span className="text-xs text-slate-500 truncate">{sublabel}</span>
          )}
        </div>
        <div className="flex items-baseline gap-2 shrink-0">
          {meta && <span className="text-xs text-slate-500 font-mono tabular-nums">{meta}</span>}
          <span
            className={`text-xs font-mono tabular-nums ${
              highlight ? 'text-cyan-300 font-semibold' : 'text-slate-300'
            }`}
          >
            {value.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800/80 overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

interface RadialScoreRingProps {
  value: number;
  label: string;
  size?: number;
  color?: string;
}

export function RadialScoreRing({
  value,
  label,
  size = 116,
  color = '#22d3ee',
}: RadialScoreRingProps) {
  const strokeWidth = 9;
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(148,163,184,0.16)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 320ms ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-bold font-mono tabular-nums text-white leading-none">
          {Math.round(clamped)}%
        </span>
        <span className="mt-1 text-[11px] text-slate-400 leading-tight px-2">{label}</span>
      </div>
    </div>
  );
}
