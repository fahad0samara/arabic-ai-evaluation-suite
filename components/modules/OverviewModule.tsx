'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BarChart3, Database, Languages, Scale } from 'lucide-react';
import type { EvalRun, Language, ModuleId } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import {
  BENCHMARK_TASKS,
  DIALECTS,
  DIALECT_ORDER,
  MODEL_BENCHMARKS,
  SYNTHETIC_DATASETS,
} from '@/lib/synthetic-data';
import { HorizontalBar, RadarChart } from '@/components/ui/Charts';

interface OverviewModuleProps {
  lang: Language;
  t: Translations;
  runs: EvalRun[];
  onNavigate: (module: ModuleId) => void;
  onLoadRun: (run: EvalRun) => void;
}

export function OverviewModule({
  lang,
  t,
  runs,
  onNavigate,
  onLoadRun,
}: OverviewModuleProps) {
  const sortedModels = useMemo(
    () => [...MODEL_BENCHMARKS].sort((a, b) => b.avgScore - a.avgScore),
    []
  );

  const [primaryModelId, setPrimaryModelId] = useState(sortedModels[0].id);
  const [secondaryModelId, setSecondaryModelId] = useState(sortedModels[1].id);

  const meanSuiteScore = useMemo(() => {
    const sum = MODEL_BENCHMARKS.reduce((acc, m) => acc + m.avgScore, 0);
    return (sum / MODEL_BENCHMARKS.length).toFixed(1);
  }, []);

  const dialectCoverage = useMemo(() => {
    return DIALECT_ORDER.map((id) => {
      const vals = MODEL_BENCHMARKS.map((m) => m.dialectCoverage[id]);
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      return { id, avg };
    });
  }, []);

  const modelA = sortedModels.find((m) => m.id === primaryModelId) || sortedModels[0];
  const modelB = sortedModels.find((m) => m.id === secondaryModelId) || sortedModels[1];

  const radarAxes = BENCHMARK_TASKS.map((task) =>
    lang === 'ar' ? task.shortAr : task.shortEn
  );

  const radarSeries = [
    {
      label: modelA.name.replace(' (Demo)', ''),
      color: '#8b5cf6',
      values: BENCHMARK_TASKS.map((task) => modelA.tasks[task.id]),
    },
    {
      label: modelB.name.replace(' (Demo)', ''),
      color: '#22d3ee',
      values: BENCHMARK_TASKS.map((task) => modelB.tasks[task.id]),
    },
  ];

  const kpis = [
    {
      label: t.overview.kpis.avgBenchmark,
      value: `${meanSuiteScore}%`,
      sub: t.overview.kpis.avgBenchmarkSub,
      icon: <BarChart3 className="w-4 h-4 text-cyan-400" />,
    },
    {
      label: t.overview.kpis.dialectsCovered,
      value: '8',
      sub: t.overview.kpis.dialectsCoveredSub,
      icon: <Languages className="w-4 h-4 text-violet-400" />,
    },
    {
      label: t.overview.kpis.datasetsCatalog,
      value: String(SYNTHETIC_DATASETS.length),
      sub: t.overview.kpis.datasetsCatalogSub,
      icon: <Database className="w-4 h-4 text-sky-400" />,
    },
    {
      label: t.overview.kpis.savedRuns,
      value: String(runs.length),
      sub: t.overview.kpis.savedRunsSub,
      icon: <Scale className="w-4 h-4 text-emerald-400" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {t.overview.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 max-w-2xl leading-relaxed">
            {t.overview.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('evaluator')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>{t.overview.startFirstEval}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="glass-panel rounded-xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">{kpi.label}</span>
              {kpi.icon}
            </div>
            <div className="text-3xl font-semibold font-mono tabular-nums text-white tracking-tight">
              {kpi.value}
            </div>
            <p className="text-xs text-slate-500">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Leaderboard + Radar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white">
                {t.overview.leaderboardTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {t.overview.leaderboardDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('benchmarks')}
              className="text-xs font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>{t.overview.openModule}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto mt-2">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-slate-800/70 text-[11px] font-medium text-slate-500">
                  <th className="py-2.5 pe-3 text-start">#</th>
                  <th className="py-2.5 px-3 text-start">{t.common.model}</th>
                  <th className="py-2.5 px-3 text-end hidden sm:table-cell">{t.common.params}</th>
                  <th className="py-2.5 px-3 text-end hidden md:table-cell">{t.common.license}</th>
                  <th className="py-2.5 px-3 text-end hidden md:table-cell">{t.common.latency}</th>
                  <th className="py-2.5 ps-3 text-end">{t.common.avgScore}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-sm">
                {sortedModels.map((model, idx) => (
                  <tr
                    key={model.id}
                    className="hover:bg-slate-800/35 transition-colors cursor-pointer"
                    onClick={() => {
                      if (idx === 0) setPrimaryModelId(model.id);
                      else setSecondaryModelId(model.id);
                    }}
                  >
                    <td className="py-2.5 pe-3 font-mono tabular-nums text-xs text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-slate-100 whitespace-nowrap">
                        {model.name}
                      </div>
                      <div className="text-[11px] text-slate-500">{model.tier}</div>
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono tabular-nums text-xs text-slate-400 hidden sm:table-cell">
                      {model.params}
                    </td>
                    <td className="py-2.5 px-3 text-end text-xs text-slate-400 hidden md:table-cell">
                      {model.license}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono tabular-nums text-xs text-slate-400 hidden md:table-cell">
                      {model.latencyMs}ms
                    </td>
                    <td className="py-2.5 ps-3 text-end">
                      <div className="inline-flex items-center gap-2.5">
                        <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden hidden sm:block">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${model.avgScore}%`,
                              background:
                                idx === 0
                                  ? 'linear-gradient(90deg,#8b5cf6,#22d3ee)'
                                  : '#6366f1',
                            }}
                          />
                        </div>
                        <span className="font-mono tabular-nums font-semibold text-white text-xs w-10 text-end">
                          {model.avgScore.toFixed(1)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5 glass-panel rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="pb-4 border-b border-slate-800/80">
            <h2 className="text-base font-semibold text-white">{t.overview.radarTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-400">{t.overview.radarDesc}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <label className="block">
                <span className="sr-only">{t.overview.compareModels} A</span>
                <select
                  value={primaryModelId}
                  onChange={(e) => setPrimaryModelId(e.target.value)}
                  className="w-full rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-violet-400"
                >
                  {sortedModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="sr-only">{t.overview.compareModels} B</span>
                <select
                  value={secondaryModelId}
                  onChange={(e) => setSecondaryModelId(e.target.value)}
                  className="w-full rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-cyan-400"
                >
                  {sortedModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center py-2">
            <RadarChart axes={radarAxes} series={radarSeries} />
          </div>
        </div>
      </div>

      {/* Dialect Coverage + Recent Runs */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-6 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white">
                {t.overview.dialectCoverageTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {t.overview.dialectCoverageDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dialect')}
              className="text-xs font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>{t.overview.openModule}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-3.5 flex-1">
            {dialectCoverage.map((item) => {
              const def = DIALECTS[item.id];
              return (
                <HorizontalBar
                  key={item.id}
                  label={lang === 'ar' ? def.nameAr : def.nameEn}
                  sublabel={lang === 'ar' ? def.regionAr : def.regionEn}
                  value={item.avg}
                  color={def.color}
                />
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-6 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white">
                {t.overview.recentRunsTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {t.overview.recentRunsDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-xs font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>{t.overview.openModule}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {runs.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4">
              <Scale className="w-8 h-8 text-slate-600 mb-3" />
              <p className="text-sm font-medium text-slate-200">{t.overview.noRunsTitle}</p>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">{t.overview.noRunsDesc}</p>
              <button
                type="button"
                onClick={() => onNavigate('evaluator')}
                className="mt-4 px-3.5 py-2 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors"
              >
                {t.overview.startFirstEval}
              </button>
            </div>
          ) : (
            <div className="mt-2 divide-y divide-slate-800/60 flex-1">
              {runs.slice(0, 5).map((run) => {
                const dial = DIALECTS[run.targetDialect];
                const winnerText =
                  run.winner === 'A'
                    ? `${run.modelA}`
                    : run.winner === 'B'
                    ? `${run.modelB}`
                    : t.common.tie;
                return (
                  <button
                    key={run.id}
                    type="button"
                    onClick={() => onLoadRun(run)}
                    className="w-full py-3.5 px-2 -mx-2 rounded-lg hover:bg-slate-800/40 transition-colors flex items-center justify-between gap-4 text-start"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-slate-100 truncate">
                        {run.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span>{lang === 'ar' ? dial.nameAr : dial.nameEn}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.common.winner}:{' '}
                          <span className="text-cyan-300">{winnerText}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {new Date(run.createdAt).toLocaleDateString(
                            lang === 'ar' ? 'ar' : 'en-US',
                            { month: 'short', day: 'numeric' }
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 text-end font-mono tabular-nums">
                      <div className="text-xs text-slate-300">
                        {run.avgA.toFixed(1)} <span className="text-slate-600">/</span>{' '}
                        {run.avgB.toFixed(1)}
                      </div>
                      <div className="text-[11px] text-slate-500">A / B</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
