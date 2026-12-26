'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, BarChart3, Info } from 'lucide-react';
import type { BenchmarkTaskId, Language, ModelBenchmark } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { BENCHMARK_TASKS, MODEL_BENCHMARKS } from '@/lib/synthetic-data';

interface BenchmarkExplorerModuleProps {
  lang: Language;
  t: Translations;
}

type SortKey = 'avgScore' | 'latencyMs' | 'name' | BenchmarkTaskId;

function scoreCellStyle(score: number): React.CSSProperties {
  // Smooth indigo/violet -> cyan -> emerald spectrum tuned for dark contrast
  const t = Math.max(0, Math.min(1, (score - 60) / 34));
  if (t < 0.45) {
    const alpha = 0.14 + (t / 0.45) * 0.22;
    return {
      backgroundColor: `rgba(139, 92, 246, ${alpha.toFixed(2)})`,
      borderColor: `rgba(139, 92, 246, ${(alpha + 0.1).toFixed(2)})`,
    };
  }
  const alpha = 0.18 + ((t - 0.45) / 0.55) * 0.34;
  return {
    backgroundColor: `rgba(34, 211, 238, ${alpha.toFixed(2)})`,
    borderColor: `rgba(34, 211, 238, ${(alpha + 0.12).toFixed(2)})`,
  };
}

export function BenchmarkExplorerModule({ lang, t }: BenchmarkExplorerModuleProps) {
  const [tierFilter, setTierFilter] = useState<'All' | 'Frontier' | 'Mid' | 'Efficient'>('All');
  const [taskFocus, setTaskFocus] = useState<'all' | BenchmarkTaskId>('all');
  const [minScore, setMinScore] = useState(60);
  const [sortKey, setSortKey] = useState<SortKey>('avgScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedCell, setSelectedCell] = useState<{
    modelId: string;
    taskId: BenchmarkTaskId;
  }>({
    modelId: MODEL_BENCHMARKS[0].id,
    taskId: 'mmlu_ar',
  });

  const taskMeans = useMemo(() => {
    const means: Record<BenchmarkTaskId, number> = {
      mmlu_ar: 0,
      dialect_qa: 0,
      translation: 0,
      summarization: 0,
      reasoning: 0,
      safety: 0,
    };
    BENCHMARK_TASKS.forEach((task) => {
      const sum = MODEL_BENCHMARKS.reduce((acc, m) => acc + m.tasks[task.id], 0);
      means[task.id] = Number((sum / MODEL_BENCHMARKS.length).toFixed(1));
    });
    return means;
  }, []);

  const filteredModels = useMemo(() => {
    return MODEL_BENCHMARKS.filter((m) => {
      if (tierFilter !== 'All' && m.tier !== tierFilter) return false;
      if (m.avgScore < minScore) return false;
      return true;
    }).sort((a, b) => {
      let va: number | string;
      let vb: number | string;
      if (sortKey === 'name') {
        va = a.name;
        vb = b.name;
      } else if (sortKey === 'avgScore' || sortKey === 'latencyMs') {
        va = a[sortKey];
        vb = b[sortKey];
      } else {
        va = a.tasks[sortKey];
        vb = b.tasks[sortKey];
      }
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return sortDir === 'asc' ? Number(va) - Number(vb) : Number(vb) - Number(va);
    });
  }, [minScore, sortDir, sortKey, tierFilter]);

  const visibleTasks = useMemo(
    () => (taskFocus === 'all' ? BENCHMARK_TASKS : BENCHMARK_TASKS.filter((tk) => tk.id === taskFocus)),
    [taskFocus]
  );

  const activeModel: ModelBenchmark | undefined = MODEL_BENCHMARKS.find(
    (m) => m.id === selectedCell.modelId
  );
  const activeTask = BENCHMARK_TASKS.find((tk) => tk.id === selectedCell.taskId);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'latencyMs' || key === 'name' ? 'asc' : 'desc');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          {t.benchmarks.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400 max-w-2xl leading-relaxed">
          {t.benchmarks.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-xl p-4 flex flex-wrap items-center gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">{t.benchmarks.filterTier}:</span>
          <div className="inline-flex rounded-lg bg-slate-900/90 p-1 border border-slate-800">
            {(['All', 'Frontier', 'Mid', 'Efficient'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  tierFilter === tier
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tier === 'All' ? t.common.all : tier}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-400">
          <span>{t.benchmarks.filterTask}:</span>
          <select
            value={taskFocus}
            onChange={(e) => setTaskFocus(e.target.value as 'all' | BenchmarkTaskId)}
            className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-cyan-400"
          >
            <option value="all">{t.common.all}</option>
            {BENCHMARK_TASKS.map((tk) => (
              <option key={tk.id} value={tk.id}>
                {lang === 'ar' ? tk.labelAr : tk.labelEn}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-3 text-xs text-slate-400 ms-auto">
          <span>{t.benchmarks.minScore}:</span>
          <input
            type="range"
            min={60}
            max={88}
            value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))}
            style={{ '--slider-accent': '#22d3ee' } as React.CSSProperties}
            className="eval-slider w-28"
          />
          <span className="font-mono tabular-nums text-cyan-300 w-8">{minScore}%</span>
        </label>
      </div>

      {/* Heatmap + Detail Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white">
                {t.benchmarks.heatmapTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">{t.benchmarks.heatmapDesc}</p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 shrink-0">
              <span>{t.benchmarks.colorScaleLow}</span>
              <span
                className="w-20 h-2.5 rounded-sm"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(139,92,246,0.25), rgba(139,92,246,0.5), rgba(34,211,238,0.55))',
                }}
                aria-hidden="true"
              />
              <span>{t.benchmarks.colorScaleHigh}</span>
            </div>
          </div>

          {filteredModels.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              <BarChart3 className="w-7 h-7 mx-auto mb-2 text-slate-600" />
              {t.common.noResults}
            </div>
          ) : (
            <div className="overflow-x-auto mt-4">
              <table className="w-full border-separate border-spacing-1.5">
                <thead>
                  <tr className="text-[11px] font-medium text-slate-400">
                    <th className="text-start pb-2 pe-2 min-w-[140px]">{t.common.model}</th>
                    {visibleTasks.map((tk) => (
                      <th key={tk.id} className="text-center pb-2 px-1 min-w-[78px]">
                        {lang === 'ar' ? tk.shortAr : tk.shortEn}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredModels.map((model) => (
                    <tr key={model.id}>
                      <td className="pe-2 py-1 text-xs font-medium text-slate-200 whitespace-nowrap">
                        {model.name}
                      </td>
                      {visibleTasks.map((tk) => {
                        const val = model.tasks[tk.id];
                        const isSelected =
                          selectedCell.modelId === model.id && selectedCell.taskId === tk.id;
                        return (
                          <td key={tk.id} className="p-0">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCell({ modelId: model.id, taskId: tk.id })
                              }
                              style={scoreCellStyle(val)}
                              className={`w-full py-2.5 px-2 rounded-lg border font-mono tabular-nums text-xs font-semibold text-white transition-transform hover:scale-[1.03] ${
                                isSelected ? 'ring-2 ring-white' : ''
                              }`}
                            >
                              {val.toFixed(1)}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="xl:col-span-4 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
            <Info className="w-4 h-4 text-cyan-400" />
            <h2 className="text-base font-semibold text-white">
              {t.benchmarks.cellDetailTitle}
            </h2>
          </div>

          {!activeModel || !activeTask ? (
            <p className="py-10 text-xs text-slate-500">{t.benchmarks.cellSelectPrompt}</p>
          ) : (
            <div className="mt-4 space-y-4 flex-1">
              <div>
                <div className="text-xs text-slate-400">{activeModel.name}</div>
                <div className="text-lg font-semibold text-white mt-0.5">
                  {lang === 'ar' ? activeTask.labelAr : activeTask.labelEn}
                </div>
              </div>

              <div className="flex items-baseline justify-between rounded-lg bg-slate-950/60 border border-slate-800 px-4 py-3">
                <span className="text-3xl font-semibold font-mono tabular-nums text-white">
                  {activeModel.tasks[activeTask.id].toFixed(1)}%
                </span>
                {(() => {
                  const delta = Number(
                    (activeModel.tasks[activeTask.id] - taskMeans[activeTask.id]).toFixed(1)
                  );
                  return (
                    <div className="text-end">
                      <div
                        className={`text-sm font-mono tabular-nums font-semibold ${
                          delta >= 0 ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {delta >= 0 ? '+' : ''}
                        {delta.toFixed(1)}
                      </div>
                      <div className="text-[11px] text-slate-500">{t.benchmarks.vsMean}</div>
                    </div>
                  );
                })()}
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-medium text-slate-300">{t.benchmarks.methodology}</div>
                <p className="text-slate-400 leading-relaxed">
                  {lang === 'ar' ? activeTask.descAr : activeTask.descEn}
                </p>
                <div className="text-slate-500 font-mono tabular-nums pt-1">
                  {t.benchmarks.sampleSize}: {activeTask.sampleCount.toLocaleString()}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs">
                <div className="font-medium text-slate-300">{t.benchmarks.modelNotes}</div>
                <p className="text-slate-400 leading-relaxed">
                  {lang === 'ar' ? activeModel.notesAr : activeModel.notesEn}
                </p>
                <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-slate-500 font-mono">
                  <span>{activeModel.params}</span>
                  <span>·</span>
                  <span>{activeModel.contextWindow}</span>
                  <span>·</span>
                  <span>{activeModel.license}</span>
                  <span>·</span>
                  <span>{activeModel.latencyMs}ms</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sortable Leaderboard */}
      <div className="glass-panel rounded-xl p-5">
        <h2 className="text-base font-semibold text-white pb-3 border-b border-slate-800/80">
          {t.benchmarks.leaderboardTitle}
        </h2>
        <div className="overflow-x-auto mt-2">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="border-b border-slate-800/70 text-[11px] font-medium text-slate-500">
                <SortableTh label={t.common.model} active={sortKey === 'name'} dir={sortDir} align="start" onClick={() => toggleSort('name')} />
                <SortableTh label={t.common.avgScore} active={sortKey === 'avgScore'} dir={sortDir} align="end" onClick={() => toggleSort('avgScore')} />
                {BENCHMARK_TASKS.map((tk) => (
                  <SortableTh
                    key={tk.id}
                    label={lang === 'ar' ? tk.shortAr : tk.shortEn}
                    active={sortKey === tk.id}
                    dir={sortDir}
                    align="end"
                    onClick={() => toggleSort(tk.id)}
                  />
                ))}
                <SortableTh label={t.common.latency} active={sortKey === 'latencyMs'} dir={sortDir} align="end" onClick={() => toggleSort('latencyMs')} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-xs">
              {filteredModels.map((m) => (
                <tr key={m.id} className="hover:bg-slate-800/35 transition-colors">
                  <td className="py-3 pe-3 font-medium text-slate-100 whitespace-nowrap">
                    {m.name}
                  </td>
                  <td className="py-3 px-2.5 text-end font-mono tabular-nums font-semibold text-cyan-300">
                    {m.avgScore.toFixed(1)}
                  </td>
                  {BENCHMARK_TASKS.map((tk) => (
                    <td
                      key={tk.id}
                      className="py-3 px-2.5 text-end font-mono tabular-nums text-slate-300"
                    >
                      {m.tasks[tk.id].toFixed(1)}
                    </td>
                  ))}
                  <td className="py-3 ps-2.5 text-end font-mono tabular-nums text-slate-400">
                    {m.latencyMs}ms
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SortableTh({
  label,
  active,
  dir,
  align,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: 'asc' | 'desc';
  align: 'start' | 'end';
  onClick: () => void;
}) {
  return (
    <th className={`py-2.5 px-2 ${align === 'end' ? 'text-end' : 'text-start'}`}>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1 whitespace-nowrap hover:text-white transition-colors ${
          active ? 'text-cyan-300' : ''
        }`}
      >
        <span>{label}</span>
        {active &&
          (dir === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
      </button>
    </th>
  );
}
