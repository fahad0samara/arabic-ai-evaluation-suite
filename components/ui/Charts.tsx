'use client';

import React, { useEffect, useId, useState } from 'react';
import { getScoreTheme } from '@/lib/score-semantics';

/**
 * One-time numeric count-up that respects prefers-reduced-motion.
 */
export function useCountUp(target: number, decimals = 1, duration = 560): number {
  const [display, setDisplay] = useState<number>(target);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const start = performance.now();
    const from = Math.max(0, target * 0.5);

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (target - from) * eased;
      setDisplay(Number(next.toFixed(decimals)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(Number(target.toFixed(decimals)));
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, decimals, duration]);

  return display;
}

export interface SparkDatum {
  label: string;
  value: number;
  unit?: string;
  color?: string;
}

interface MiniSparklineProps {
  data: SparkDatum[];
  variant?: 'area' | 'bar' | 'dots';
  color?: string;
  rtl?: boolean;
  height?: number;
  showMinMax?: boolean;
}

/**
 * Data-normalized micro-viz:
 * - domain = [dataMin - 15% span, dataMax + 15% span] so true variance is always legible
 * - variants: 'area' (normalized line+gradient+min/max labels), 'bar' (true relative bars), 'dots' (lollipop run scores)
 */
export function MiniSparkline({
  data,
  variant = 'area',
  color = '#22d3ee',
  rtl = false,
  height = 28,
  showMinMax = false,
}: MiniSparklineProps) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (!data.length) {
    return (
      <div
        style={{ height }}
        className="w-full rounded border border-dashed border-white/[0.1] flex items-center justify-center text-[10px] text-slate-400"
      >
        —
      </div>
    );
  }

  const ordered = rtl ? [...data].reverse() : data;
  const rawMin = Math.min(...ordered.map((d) => d.value));
  const rawMax = Math.max(...ordered.map((d) => d.value));
  const rawRange = rawMax - rawMin;
  // Normalize domain strictly to data min/max +/- 15% (with safe fallback when all values identical)
  const pad = rawRange > 0 ? rawRange * 0.15 : Math.max(Math.abs(rawMax) * 0.15, 1);
  const domainMin = variant === 'bar' && rawMin > 0 && rawMin < rawMax * 0.35 ? 0 : rawMin - pad;
  const domainMax = rawMax + pad;
  const span = Math.max(domainMax - domainMin, 0.001);

  const activeDatum = hoverIdx !== null ? ordered[hoverIdx] : null;
  const topPx = 3;
  const botPx = 2;
  const usablePx = Math.max(10, height - topPx - botPx);

  if (variant === 'bar') {
    return (
      <div
        className="relative w-full flex items-end gap-[3px] border-b border-white/[0.08]"
        style={{ height }}
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label="Normalized distribution bar chart"
      >
        {ordered.map((d, i) => {
          const pct = Math.max(16, Math.min(100, ((d.value - domainMin) / span) * 100));
          const barColor = d.color || color;
          const isHovered = hoverIdx === i;
          return (
            <button
              key={`${d.label}-${i}`}
              type="button"
              onMouseEnter={() => setHoverIdx(i)}
              onFocus={() => setHoverIdx(i)}
              onBlur={() => setHoverIdx(null)}
              aria-label={`${d.label}: ${d.value}${d.unit ?? ''}`}
              className="flex-1 h-full flex items-end cursor-pointer group focus-visible:outline focus-visible:outline-1 focus-visible:outline-cyan-400 rounded-t-[2px]"
            >
              <span
                className="w-full rounded-t-[2px] transition-[opacity,background-color] duration-150"
                style={{
                  height: `${pct}%`,
                  background: isHovered
                    ? '#f8fafc'
                    : `linear-gradient(180deg, ${barColor} 0%, ${barColor}55 100%)`,
                  opacity: hoverIdx === null || isHovered ? 1 : 0.4,
                }}
              />
            </button>
          );
        })}

        {activeDatum && hoverIdx !== null && (
          <div
            className="pointer-events-none absolute -top-7 z-30 px-2 py-0.5 rounded-md bg-[#0b1220] border border-white/15 shadow-xl text-[11px] font-medium text-white whitespace-nowrap tabular-nums"
            style={{
              left: `${Math.min(82, Math.max(18, ((hoverIdx + 0.5) / ordered.length) * 100))}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <span className="text-slate-300 me-1">{activeDatum.label}</span>
            <span style={{ color: activeDatum.color || color }}>
              {activeDatum.value}
              {activeDatum.unit ?? ''}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'dots') {
    const isSingle = ordered.length === 1;
    return (
      <div
        className="relative w-full flex items-end border-b border-white/[0.08]"
        style={{ height }}
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label="Run score plot"
      >
        {/* subtle mid guide */}
        <span
          className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-white/[0.06]"
          aria-hidden="true"
        />
        <div className="relative w-full h-full flex items-end justify-around px-1">
          {ordered.map((d, i) => {
            const pct = isSingle
              ? 68
              : Math.max(20, Math.min(92, ((d.value - domainMin) / span) * 100));
            const dotColor = d.color || getScoreTheme(d.value).hex;
            const isHovered = hoverIdx === i;
            return (
              <button
                key={`${d.label}-${i}`}
                type="button"
                onMouseEnter={() => setHoverIdx(i)}
                onFocus={() => setHoverIdx(i)}
                onBlur={() => setHoverIdx(null)}
                aria-label={`${d.label}: ${d.value}${d.unit ?? ''}`}
                className="relative flex-1 h-full flex items-end justify-center cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-cyan-400"
              >
                <span
                  className="w-[2px] rounded-full transition-opacity duration-150"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: dotColor,
                    opacity: hoverIdx === null || isHovered ? 0.55 : 0.2,
                  }}
                />
                <span
                  className="absolute w-2 h-2 rounded-full border border-[#070b12] transition-transform duration-150"
                  style={{
                    bottom: `calc(${pct}% - 4px)`,
                    backgroundColor: isHovered ? '#f8fafc' : dotColor,
                    transform: isHovered ? 'scale(1.35)' : 'scale(1)',
                  }}
                />
              </button>
            );
          })}
        </div>

        {activeDatum && hoverIdx !== null && (
          <div
            className="pointer-events-none absolute -top-7 z-30 px-2 py-0.5 rounded-md bg-[#0b1220] border border-white/15 shadow-xl text-[11px] font-medium text-white whitespace-nowrap tabular-nums"
            style={{
              left: `${Math.min(82, Math.max(18, ((hoverIdx + 0.5) / ordered.length) * 100))}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <span className="text-slate-300 me-1">{activeDatum.label}</span>
            <span style={{ color: activeDatum.color || getScoreTheme(activeDatum.value).hex }}>
              {activeDatum.value}
              {activeDatum.unit ?? ''}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Area sparkline with normalized domain & optional min/max labels
  const svgW = 160;
  const pts = ordered.map((d, i) => {
    const x = ordered.length === 1 ? svgW / 2 : (i / (ordered.length - 1)) * svgW;
    const y = topPx + usablePx - ((d.value - domainMin) / span) * usablePx;
    return { x, y, datum: d };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${svgW} ${height} L 0 ${height} Z`;

  return (
    <div className="relative w-full flex items-center gap-1.5" style={{ height }}>
      {showMinMax && (
        <span className="text-[9px] leading-none text-slate-400 tabular-nums shrink-0 self-end pb-0.5">
          {rawMin.toFixed(0)}
        </span>
      )}
      <div className="relative flex-1 h-full">
        <svg
          viewBox={`0 0 ${svgW} ${height}`}
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Normalized trend area sparkline"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.38" />
              <stop offset="100%" stopColor={color} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1={height - 0.5}
            x2={svgW}
            y2={height - 0.5}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <path d={areaPath} fill={`url(#${gradId})`} />
          <path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {pts.map((p, i) => (
            <g key={`${p.datum.label}-${i}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={hoverIdx === i ? 3.4 : 1.7}
                fill={hoverIdx === i ? '#f8fafc' : color}
                stroke={hoverIdx === i ? color : 'none'}
                strokeWidth="1.5"
              />
              <rect
                x={p.x - svgW / Math.max(ordered.length * 2, 2)}
                y={0}
                width={svgW / Math.max(ordered.length, 1)}
                height={height}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          ))}
        </svg>

        {activeDatum && hoverIdx !== null && (
          <div
            className="pointer-events-none absolute -top-7 z-30 px-2 py-0.5 rounded-md bg-[#0b1220] border border-white/15 shadow-xl text-[11px] font-medium text-white whitespace-nowrap tabular-nums"
            style={{
              left: `${Math.min(82, Math.max(18, (hoverIdx / Math.max(ordered.length - 1, 1)) * 100))}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <span className="text-slate-300 me-1">{activeDatum.label}</span>
            <span style={{ color }}>
              {activeDatum.value}
              {activeDatum.unit ?? ''}
            </span>
          </div>
        )}
      </div>
      {showMinMax && (
        <span className="text-[9px] leading-none text-slate-300 tabular-nums shrink-0 self-start pt-0.5">
          {rawMax.toFixed(0)}
        </span>
      )}
    </div>
  );
}

interface DialectMiniSparkProps {
  values: Array<{ label: string; score: number }>;
  rtl?: boolean;
}

export function DialectMiniSpark({ values, rtl = false }: DialectMiniSparkProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const ordered = rtl ? [...values].reverse() : values;
  const minVal = Math.min(...ordered.map((v) => v.score));
  const maxVal = Math.max(...ordered.map((v) => v.score));
  const pad = Math.max((maxVal - minVal) * 0.15, 2);
  const domMin = minVal - pad;
  const domSpan = Math.max(maxVal + pad - domMin, 1);

  return (
    <div
      className="relative inline-flex items-end gap-[3px] h-5"
      onMouseLeave={() => setHovered(null)}
      aria-label="Dialect score sparkline"
    >
      {ordered.map((item, i) => {
        const theme = getScoreTheme(item.score);
        const hPct = Math.max(18, Math.min(100, ((item.score - domMin) / domSpan) * 100));
        return (
          <button
            key={`${item.label}-${i}`}
            type="button"
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(null)}
            aria-label={`${item.label}: ${item.score}%`}
            className="w-[5px] rounded-[2px] transition-opacity duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-cyan-400"
            style={{
              height: `${hPct}%`,
              backgroundColor: theme.hex,
              opacity: hovered === null || hovered === i ? 0.94 : 0.32,
            }}
          />
        );
      })}

      {hovered !== null && ordered[hovered] && (
        <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-md bg-[#0b1220] border border-white/15 shadow-xl text-[11px] text-white whitespace-nowrap tabular-nums">
          <span className="text-slate-300 me-1">{ordered[hovered].label}</span>
          <span className={getScoreTheme(ordered[hovered].score).textClass}>
            {ordered[hovered].score}%
          </span>
        </div>
      )}
    </div>
  );
}

export interface RadarSeries {
  label: string;
  color: string;
  values: number[];
}

interface RadarChartProps {
  axes: string[];
  series: RadarSeries[];
  size?: number;
}

export function RadarChart({ axes, series, size = 264 }: RadarChartProps) {
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.33;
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
    <div className="w-full flex flex-col items-center relative">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[290px] h-auto overflow-visible"
        role="img"
        aria-label="Model capability radar chart"
        onMouseLeave={() => setHoveredAxis(null)}
      >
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
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1}
              strokeDasharray={ring === 100 ? undefined : '2 3'}
            />
          );
        })}

        {axes.map((axis, i) => {
          const outer = getPoint(i, 100);
          const labelPt = getPoint(i, 126);
          const isActive = hoveredAxis === i;
          return (
            <g
              key={axis}
              onMouseEnter={() => setHoveredAxis(i)}
              className="cursor-pointer"
            >
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke={isActive ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.05)'}
                strokeWidth={isActive ? 1.5 : 1}
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-[11px] font-medium transition-colors ${
                  isActive ? 'fill-white' : 'fill-slate-300'
                }`}
              >
                {axis}
              </text>
            </g>
          );
        })}

        {[50, 75, 100].map((val) => {
          const pt = getPoint(0, val);
          return (
            <text
              key={val}
              x={pt.x + 6}
              y={pt.y + 3}
              className="fill-slate-400 text-[10px] tabular-nums"
            >
              {val}
            </text>
          );
        })}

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
                const active = hoveredAxis === i;
                return (
                  <circle
                    key={`${s.label}-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r={active ? 4.4 : 3}
                    fill="#070b12"
                    stroke={s.color}
                    strokeWidth={2}
                    onMouseEnter={() => setHoveredAxis(i)}
                    className="cursor-pointer transition-all duration-150"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      {hoveredAxis !== null ? (
        <div className="mt-2 px-3 py-1.5 rounded-lg bg-[#0b1220] border border-white/12 text-[11px] flex flex-wrap items-center justify-center gap-3 tabular-nums">
          <span className="font-semibold text-white">{axes[hoveredAxis]}</span>
          {series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-[2px]"
                style={{ backgroundColor: s.color }}
                aria-hidden="true"
              />
              <span className="text-slate-300">{s.label}:</span>
              <span className="font-semibold text-white">{s.values[hoveredAxis].toFixed(1)}%</span>
            </span>
          ))}
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-300">
          {series.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-[2px]"
                style={{ backgroundColor: s.color }}
                aria-hidden="true"
              />
              <span className="font-medium whitespace-nowrap">{s.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface HorizontalBarProps {
  label: string;
  sublabel?: string;
  value: number;
  max?: number;
  color?: string;
  semantic?: boolean;
  highlight?: boolean;
  meta?: string;
  tooltipText?: string;
}

export function HorizontalBar({
  label,
  sublabel,
  value,
  max = 100,
  color,
  semantic = false,
  highlight = false,
  meta,
  tooltipText,
}: HorizontalBarProps) {
  const theme = getScoreTheme(value);
  const fillStyle = semantic
    ? { background: theme.barGradient }
    : { backgroundColor: color || theme.hex };
  const valueClass = semantic
    ? theme.textClass
    : highlight
    ? 'text-cyan-300 font-semibold'
    : 'text-slate-200';
  const pct = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className="space-y-1.5 group" title={tooltipText}>
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0 flex items-baseline gap-2">
          <span
            className={`text-[13px] truncate ${
              highlight ? 'text-white font-semibold' : 'text-slate-200 font-medium'
            }`}
          >
            {label}
          </span>
          {sublabel && (
            <span className="text-[11px] text-slate-400 truncate">{sublabel}</span>
          )}
        </div>
        <div className="flex items-baseline gap-2 shrink-0">
          {meta && <span className="text-[11px] text-slate-400 tabular-nums">{meta}</span>}
          <span className={`text-[12px] font-semibold tabular-nums ${valueClass}`}>
            {value.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="h-2 w-full rounded-full bg-white/[0.08] overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${pct}%`, ...fillStyle }}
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
  size = 128,
  color,
}: RadialScoreRingProps) {
  const theme = getScoreTheme(value);
  const strokeColor = color || theme.hex;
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
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 320ms ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
        <span className="text-[28px] font-semibold tabular-nums text-white leading-none">
          {Math.round(clamped)}%
        </span>
        <span className="mt-1.5 text-[11px] text-slate-300 leading-tight">{label}</span>
      </div>
    </div>
  );
}

export function ModuleSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading module">
      <div className="space-y-2">
        <div className="h-7 w-56 rounded-lg bg-white/[0.08]" />
        <div className="h-4 w-80 max-w-full rounded bg-white/[0.05]" />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="glass-panel rounded-[12px] h-[98px] p-3 flex flex-col justify-between">
            <div className="h-4 w-24 rounded bg-white/[0.07]" />
            <div className="h-7 w-16 rounded bg-white/[0.09]" />
            <div className="h-5 w-full rounded bg-white/[0.04]" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 glass-panel rounded-[12px] h-64 bg-white/[0.02]" />
        <div className="lg:col-span-5 glass-panel rounded-[12px] h-64 bg-white/[0.02]" />
      </div>
    </div>
  );
}
