'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BarChart3, Database, Languages, Scale } from 'lucide-react';
import type { BenchmarkTaskId, EvalRun, Language, ModuleId } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import {
  BENCHMARK_TASKS,
  DIALECTS,
  DIALECT_ORDER,
  MODEL_BENCHMARKS,
  SYNTHETIC_DATASETS,
} from '@/lib/synthetic-data';
import { getScoreTheme } from '@/lib/score-semantics';
import {
  DialectMiniSpark,
  MiniSparkline,
  RadarChart,
  useCountUp,
} from '@/components/ui/Charts';

interface OverviewModuleProps {
  lang: Language;
  t: Translations;
  runs: EvalRun[];
  onNavigate: (module: ModuleId) => void;
  onLoadRun: (run: EvalRun) => void;
}

const FADE_UP = {
  hidden: { opacity: 0, y: 8 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.22,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

function AnimatedKpiValue({
  target,
  decimals = 0,
  suffix = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const val = useCountUp(target, decimals, 520);
  return (
    <span className="text-[28px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-white">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

export function OverviewModule({
  lang,
  t,
  runs,
  onNavigate,
  onLoadRun,
}: OverviewModuleProps) {
  const isRtl = lang === 'ar';

  const sortedModels = useMemo(
    () => [...MODEL_BENCHMARKS].sort((a, b) => b.avgScore - a.avgScore),
    []
  );

  const [primaryModelId, setPrimaryModelId] = useState(sortedModels[0].id);
  const [secondaryModelId, setSecondaryModelId] = useState(sortedModels[1].id);
  const [focusedTask, setFocusedTask] = useState<'all' | BenchmarkTaskId>('all');

  const meanSuiteScore = useMemo(() => {
    const sum = MODEL_BENCHMARKS.reduce((acc, m) => acc + m.avgScore, 0);
    return Number((sum / MODEL_BENCHMARKS.length).toFixed(1));
  }, []);

  const taskMeans = useMemo(() => {
    return BENCHMARK_TASKS.map((task) => {
      const avg =
        MODEL_BENCHMARKS.reduce((acc, m) => acc + m.tasks[task.id], 0) /
        MODEL_BENCHMARKS.length;
      return {
        id: task.id,
        label: isRtl ? task.shortAr : task.shortEn,
        fullLabel: isRtl ? task.labelAr : task.labelEn,
        value: Number(avg.toFixed(1)),
      };
    });
  }, [isRtl]);

  const dialectCoverage = useMemo(() => {
    const items = DIALECT_ORDER.map((id) => {
      const vals = MODEL_BENCHMARKS.map((m) => m.dialectCoverage[id]);
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      const topModel = [...MODEL_BENCHMARKS].sort(
        (a, b) => b.dialectCoverage[id] - a.dialectCoverage[id]
      )[0];
      return {
        id,
        avg: Number(avg.toFixed(1)),
        topModel: topModel.name.replace(' (Demo)', ''),
        topScore: topModel.dialectCoverage[id],
        deltaVsMsa: 0,
      };
    });
    const msaAvg = items.find((i) => i.id === 'msa')?.avg ?? items[0].avg;
    return items.map((item) => ({
      ...item,
      deltaVsMsa: Number((item.avg - msaAvg).toFixed(1)),
    }));
  }, []);

  const datasetTotalRows = useMemo(
    () => SYNTHETIC_DATASETS.reduce((sum, d) => sum + d.rows, 0),
    []
  );

  const avgDialectCoverage = useMemo(() => {
    const sum = dialectCoverage.reduce((acc, d) => acc + d.avg, 0);
    return Number((sum / dialectCoverage.length).toFixed(1));
  }, [dialectCoverage]);

  const meanScoreTheme = getScoreTheme(meanSuiteScore);
  const dialectTheme = getScoreTheme(avgDialectCoverage);

  const displayModels = useMemo(() => {
    if (focusedTask === 'all') {
      return sortedModels.map((m) => ({ model: m, displayScore: m.avgScore }));
    }
    return [...MODEL_BENCHMARKS]
      .sort((a, b) => b.tasks[focusedTask] - a.tasks[focusedTask])
      .map((m) => ({ model: m, displayScore: m.tasks[focusedTask] }));
  }, [focusedTask, sortedModels]);

  const modelA = sortedModels.find((m) => m.id === primaryModelId) || sortedModels[0];
  const modelB = sortedModels.find((m) => m.id === secondaryModelId) || sortedModels[1];

  const radarAxes = BENCHMARK_TASKS.map((task) =>
    isRtl ? task.shortAr : task.shortEn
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

  // Meaningful normalized micro-viz series (zero decorative uniform blocks)
  const scoreSpark = useMemo(
    () =>
      [...sortedModels]
        .reverse()
        .map((m) => ({
          label: m.name.replace(' (Demo)', ''),
          value: m.avgScore,
          unit: '%',
        })),
    [sortedModels]
  );

  const dialectSpark = useMemo(
    () =>
      dialectCoverage.map((d) => ({
        label: isRtl ? DIALECTS[d.id].nameAr : DIALECTS[d.id].nameEn,
        value: d.avg,
        unit: '%',
        color: getScoreTheme(d.avg).hex,
      })),
    [dialectCoverage, isRtl]
  );

  const datasetSpark = useMemo(
    () =>
      [...SYNTHETIC_DATASETS]
        .sort((a, b) => b.rows - a.rows)
        .map((d) => ({
          label: d.name.split(' ')[0],
          value: d.rows,
          unit: isRtl ? ' صف' : ' rows',
          color: '#22d3ee',
        })),
    [isRtl]
  );

  const runsSpark = useMemo(() => {
    return [...runs]
      .slice(0, 8)
      .reverse()
      .map((r, i) => {
        const best = Math.max(r.avgA, r.avgB);
        return {
          label: `#${i + 1} ${r.title.slice(0, 14)}`,
          value: best,
          unit: '%',
          color: getScoreTheme(best).hex,
        };
      });
  }, [runs]);

  const meanBandRange =
    meanSuiteScore >= 85
      ? '85–100'
      : meanSuiteScore >= 70
      ? '70–84'
      : meanSuiteScore >= 55
      ? '55–69'
      : '<55';

  const kpis = [
    {
      id: 'mean-score',
      label: t.overview.kpis.avgBenchmark,
      target: meanSuiteScore,
      decimals: 1,
      suffix: '%',
      delta: isRtl ? meanScoreTheme.labelAr : meanScoreTheme.labelEn,
      deltaTitle: isRtl
        ? `${meanSuiteScore.toFixed(1)} · النطاق: ${meanScoreTheme.labelAr} (${meanBandRange}) — متوسط 7 نماذج عبر 6 مهام`
        : `${meanSuiteScore.toFixed(1)} · band: ${meanScoreTheme.labelEn} (${meanBandRange}) — mean across 7 demo models & 6 tasks`,
      deltaClass: `${meanScoreTheme.textClass} ${meanScoreTheme.bgClass} ${meanScoreTheme.borderClass}`,
      chipClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25',
      icon: <BarChart3 className="w-3.5 h-3.5" />,
      sparkData: scoreSpark,
      sparkVariant: 'area' as const,
      sparkColor: meanScoreTheme.hex,
      showMinMax: true,
    },
    {
      id: 'dialects',
      label: t.overview.kpis.dialectsCovered,
      target: DIALECT_ORDER.length,
      decimals: 0,
      suffix: '',
      delta: `${avgDialectCoverage.toFixed(0)}% avg`,
      deltaTitle: isRtl
        ? `${avgDialectCoverage.toFixed(1)}% متوسط تغطية اللهجات الثماني عبر جميع النماذج التجريبية`
        : `${avgDialectCoverage.toFixed(1)}% mean benchmark accuracy across all 8 Arabic dialect varieties`,
      deltaClass: `${dialectTheme.textClass} ${dialectTheme.bgClass} ${dialectTheme.borderClass}`,
      chipClass: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
      icon: <Languages className="w-3.5 h-3.5" />,
      sparkData: dialectSpark,
      sparkVariant: 'bar' as const,
      sparkColor: '#8b5cf6',
      showMinMax: false,
    },
    {
      id: 'datasets',
      label: t.overview.kpis.datasetsCatalog,
      target: SYNTHETIC_DATASETS.length,
      decimals: 0,
      suffix: '',
      delta: `${(datasetTotalRows / 1000).toFixed(1)}k rows`,
      deltaTitle: isRtl
        ? `${datasetTotalRows.toLocaleString()} صفاً اصطناعياً عبر ${SYNTHETIC_DATASETS.length} مجموعات بيانات قابلة للتنزيل`
        : `${datasetTotalRows.toLocaleString()} total synthetic rows across ${SYNTHETIC_DATASETS.length} downloadable datasets`,
      deltaClass: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/25',
      chipClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
      icon: <Database className="w-3.5 h-3.5" />,
      sparkData: datasetSpark,
      sparkVariant: 'bar' as const,
      sparkColor: '#22d3ee',
      showMinMax: false,
    },
    {
      id: 'runs',
      label: t.overview.kpis.savedRuns,
      target: runs.length,
      decimals: 0,
      suffix: '',
      delta: runs.length > 0 ? (isRtl ? 'محلي' : 'Local') : (isRtl ? 'فارغ' : 'Empty'),
      deltaTitle: isRtl
        ? `محفوظ محلياً في المتصفح (localStorage) — النقاط تمثل أعلى درجة في كل جولة`
        : `Persisted locally in browser (localStorage) — dots show winning score per saved run`,
      deltaClass: 'text-slate-200 bg-white/[0.06] border-white/[0.12]',
      chipClass: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
      icon: <Scale className="w-3.5 h-3.5" />,
      sparkData: runsSpark,
      sparkVariant: 'dots' as const,
      sparkColor: '#f59e0b',
      showMinMax: false,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Compact Header Row */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="show"
        variants={FADE_UP}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5"
      >
        <div className="min-w-0">
          <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
            {t.overview.title}
          </h1>
          <p className="mt-1 text-[13px] text-slate-300 max-w-2xl leading-snug">
            {t.overview.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 no-print">
          <button
            type="button"
            onClick={() => onNavigate('benchmarks')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.12] rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{isRtl ? 'المصفوفة' : 'Matrix'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('evaluator')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 border border-violet-400/25 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{t.overview.startFirstEval}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* Auto-fit 4-across KPI Row down to ~740px width, <=100px tall */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
        {kpis.map((kpi, idx) => (
          <motion.div
            key={kpi.id}
            custom={idx + 1}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="glass-panel glass-panel-hover rounded-[12px] px-3 py-2 h-[98px] flex flex-col justify-between overflow-visible min-w-0"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className={`w-6 h-6 rounded-[6px] border flex items-center justify-center shrink-0 ${kpi.chipClass}`}
                aria-hidden="true"
              >
                {kpi.icon}
              </span>
              <span className="kpi-label truncate">{kpi.label}</span>
            </div>

            <div className="flex items-baseline justify-between gap-1.5 min-w-0">
              <AnimatedKpiValue
                target={kpi.target}
                decimals={kpi.decimals}
                suffix={kpi.suffix}
              />
              <span
                title={kpi.deltaTitle}
                tabIndex={0}
                className={`px-1.5 py-0.5 rounded border text-[10px] font-medium tabular-nums whitespace-nowrap shrink-0 cursor-help ${kpi.deltaClass}`}
              >
                {kpi.delta}
              </span>
            </div>

            <div className="w-full h-[26px]">
              <MiniSparkline
                data={kpi.sparkData}
                variant={kpi.sparkVariant}
                color={kpi.sparkColor}
                rtl={isRtl}
                height={26}
                showMinMax={kpi.showMinMax}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Above-the-Fold Hero Split: 58% Leaderboard / 42% Dialect Heatstrip + Task Chips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Model Leaderboard (7/12 ≈ 58%) */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="show"
          variants={FADE_UP}
          className="lg:col-span-7 glass-panel glass-panel-hover rounded-[12px] p-4 flex flex-col min-w-0"
        >
          <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-white/[0.06]">
            <div className="min-w-0">
              <h2 className="section-label truncate">
                {t.overview.leaderboardTitle}
                {focusedTask !== 'all' && (
                  <span className="ms-2 text-cyan-300 font-medium normal-case">
                    · {taskMeans.find((tk) => tk.id === focusedTask)?.label}
                  </span>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0 no-print">
              {focusedTask !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFocusedTask('all')}
                  className="text-[11px] font-medium text-slate-300 hover:text-white border border-white/[0.1] rounded-md px-2 py-0.5 transition-colors whitespace-nowrap"
                >
                  {t.common.all}
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('benchmarks')}
                className="text-[11px] font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap inline-flex items-center gap-1"
              >
                <span>{t.overview.openModule}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="mt-1 overflow-auto max-h-[340px] flex-1">
            <table className="w-full border-collapse text-start">
              <thead className="sticky top-0 z-10 bg-[#0d1421]/95 backdrop-blur-sm">
                <tr className="border-b border-white/[0.08] text-[11px] font-medium text-slate-300">
                  <th className="py-2 pe-2 text-start w-8">#</th>
                  <th className="py-2 px-2 text-start">{t.common.model}</th>
                  <th className="py-2 px-2 text-start min-w-[140px]">
                    {isRtl ? 'الدرجة (0–100)' : 'Score (0–100)'}
                  </th>
                  <th className="py-2 ps-2 text-end hidden sm:table-cell">
                    {isRtl ? 'طيف اللهجات' : 'Dialects'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] text-[13px]">
                {displayModels.map(({ model, displayScore }, idx) => {
                  const theme = getScoreTheme(displayScore);
                  const isCompared =
                    model.id === primaryModelId || model.id === secondaryModelId;
                  const isLeader = idx === 0;
                  const dialectSparkItems = DIALECT_ORDER.map((dId) => ({
                    label: isRtl ? DIALECTS[dId].nameAr : DIALECTS[dId].nameEn,
                    score: model.dialectCoverage[dId],
                  }));

                  return (
                    <tr
                      key={model.id}
                      onClick={() => {
                        if (idx === 0) setPrimaryModelId(model.id);
                        else setSecondaryModelId(model.id);
                      }}
                      className={`cursor-pointer transition-colors even:bg-white/[0.02] hover:bg-white/[0.06] ${
                        isCompared ? 'bg-violet-500/[0.06]' : ''
                      }`}
                    >
                      <td className="py-2 pe-2 tabular-nums text-[12px] font-semibold">
                        {isLeader ? (
                          <span
                            title={isRtl ? 'المرتبة الأولى' : 'Rank 1 leader'}
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full ring-1 ring-amber-400/75 bg-amber-500/15 text-amber-300 text-[11px]"
                          >
                            1
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-5 h-5 text-slate-400">
                            {idx + 1}
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-2 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-100 whitespace-nowrap">
                            {model.name.replace(' (Demo)', '')}
                          </span>
                          <span className="text-[11px] text-slate-400 tabular-nums hidden md:inline">
                            {model.params} · {model.latencyMs}ms
                          </span>
                        </div>
                      </td>
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-2.5">
                          <div className="flex-1 h-2 rounded-full bg-white/[0.09] overflow-hidden min-w-[72px]">
                            <div
                              className="h-full rounded-full transition-[width] duration-300 ease-out"
                              style={{
                                width: `${displayScore}%`,
                                background: theme.barGradient,
                              }}
                            />
                          </div>
                          <span
                            title={`${displayScore.toFixed(1)} · band: ${theme.labelEn}`}
                            className={`tabular-nums text-[12px] font-semibold w-10 text-end shrink-0 ${theme.textClass}`}
                          >
                            {displayScore.toFixed(1)}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 ps-2 text-end hidden sm:table-cell">
                        <DialectMiniSpark values={dialectSparkItems} rtl={isRtl} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-2.5 pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-[2px] bg-emerald-400" aria-hidden="true" />
                ≥85
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-[2px] bg-cyan-400" aria-hidden="true" />
                70–84
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-[2px] bg-amber-400" aria-hidden="true" />
                55–69
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-[2px] bg-rose-400" aria-hidden="true" />
                &lt;55
              </span>
            </div>
            <span>{isRtl ? 'انقر أي صف لتحديث المقارنة' : 'Click row to compare'}</span>
          </div>
        </motion.div>

        {/* Right: Dialect Coverage Heatstrip + Delta vs MSA + Task Chips (5/12 ≈ 42%) */}
        <motion.div
          custom={6}
          initial="hidden"
          animate="show"
          variants={FADE_UP}
          className="lg:col-span-5 glass-panel glass-panel-hover rounded-[12px] p-4 flex flex-col justify-between gap-3 min-w-0"
        >
          <div>
            <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-white/[0.06]">
              <h2 className="section-label truncate">{t.overview.dialectCoverageTitle}</h2>
              <button
                type="button"
                onClick={() => onNavigate('dialect')}
                className="text-[11px] font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap inline-flex items-center gap-1 shrink-0 no-print"
              >
                <span>{t.overview.openModule}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="mt-2.5 space-y-2">
              {dialectCoverage.map((item) => {
                const def = DIALECTS[item.id];
                const theme = getScoreTheme(item.avg);
                const isMsa = item.id === 'msa';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate('dialect')}
                    title={`${isRtl ? def.nameAr : def.nameEn}: ${item.avg.toFixed(1)}% · ${
                      isMsa
                        ? isRtl
                          ? 'المرجع الأساسي'
                          : 'MSA baseline'
                        : `${item.deltaVsMsa >= 0 ? '+' : ''}${item.deltaVsMsa.toFixed(1)} vs MSA`
                    } · ${isRtl ? 'الأعلى' : 'Top'}: ${item.topModel} (${item.topScore}%)`}
                    className="w-full text-start group rounded-md px-1 -mx-1 py-0.5 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="grid grid-cols-[minmax(82px,106px)_1fr_36px_44px] items-center gap-2">
                      <span className="text-[12px] font-medium text-slate-200 truncate group-hover:text-white">
                        {isRtl ? def.nameAr : def.nameEn}
                      </span>
                      <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-[width] duration-300 ease-out"
                          style={{
                            width: `${item.avg}%`,
                            background: theme.barGradient,
                          }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-semibold tabular-nums text-end ${theme.textClass}`}
                      >
                        {item.avg.toFixed(0)}%
                      </span>
                      <span
                        className={`text-[10px] font-medium tabular-nums text-end ${
                          isMsa
                            ? 'text-slate-400'
                            : item.deltaVsMsa >= 0
                            ? 'text-emerald-300'
                            : item.deltaVsMsa > -8
                            ? 'text-amber-300'
                            : 'text-rose-300'
                        }`}
                      >
                        {isMsa
                          ? isRtl
                            ? 'أساس'
                            : 'base'
                          : `${item.deltaVsMsa >= 0 ? '+' : ''}${item.deltaVsMsa.toFixed(1)}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6 Interactive Task Score Chips */}
          <div className="pt-2.5 border-t border-white/[0.06]">
            <div className="flex items-center justify-between mb-2">
              <span className="kpi-label">
                {isRtl ? 'متوسط المهام (انقر للفرز)' : 'Task Means (Click to Rank)'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {taskMeans.map((tk) => {
                const theme = getScoreTheme(tk.value);
                const active = focusedTask === tk.id;
                return (
                  <button
                    key={tk.id}
                    type="button"
                    title={`${tk.fullLabel}: ${tk.value.toFixed(1)}% · band: ${theme.labelEn}`}
                    onClick={() =>
                      setFocusedTask((prev) => (prev === tk.id ? 'all' : tk.id))
                    }
                    className={`rounded-lg border px-2.5 py-1.5 text-start transition-all duration-150 ${
                      active
                        ? `${theme.bgClass} ${theme.borderClass} ring-1 ring-white/30`
                        : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.16] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="text-[11px] text-slate-300 truncate">{tk.label}</div>
                    <div className={`text-[13px] font-semibold tabular-nums mt-0.5 ${theme.textClass}`}>
                      {tk.value.toFixed(1)}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Secondary Row: Capability Radar + Recent Evaluation Runs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <motion.div
          custom={7}
          initial="hidden"
          animate="show"
          variants={FADE_UP}
          className="lg:col-span-5 glass-panel glass-panel-hover rounded-[12px] p-4 flex flex-col justify-between gap-3 min-w-0"
        >
          <div className="pb-3 border-b border-white/[0.06] space-y-2.5">
            <h2 className="section-label truncate">{t.overview.radarTitle}</h2>
            <div className="grid grid-cols-2 gap-2 no-print">
              <select
                aria-label={`${t.overview.compareModels} A`}
                value={primaryModelId}
                onChange={(e) => setPrimaryModelId(e.target.value)}
                className="w-full rounded-lg bg-[#090f1a] border border-white/[0.1] px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-violet-400"
              >
                {sortedModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <select
                aria-label={`${t.overview.compareModels} B`}
                value={secondaryModelId}
                onChange={(e) => setSecondaryModelId(e.target.value)}
                className="w-full rounded-lg bg-[#090f1a] border border-white/[0.1] px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-cyan-400"
              >
                {sortedModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <RadarChart axes={radarAxes} series={radarSeries} />
          </div>
        </motion.div>

        <motion.div
          custom={8}
          initial="hidden"
          animate="show"
          variants={FADE_UP}
          className="lg:col-span-7 glass-panel glass-panel-hover rounded-[12px] p-4 flex flex-col min-w-0"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
            <div>
              <h2 className="section-label">{t.overview.recentRunsTitle}</h2>
              <p className="mt-0.5 text-[12px] text-slate-400">{t.overview.recentRunsDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-[11px] font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap inline-flex items-center gap-1 shrink-0 no-print"
            >
              <span>{t.overview.openModule}</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {runs.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4">
              <Scale className="w-7 h-7 text-slate-500 mb-2.5" />
              <p className="text-[13px] font-medium text-slate-200">{t.overview.noRunsTitle}</p>
              <p className="mt-1 text-[12px] text-slate-400 max-w-xs">{t.overview.noRunsDesc}</p>
              <button
                type="button"
                onClick={() => onNavigate('evaluator')}
                className="mt-3 px-3 py-1.5 text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 rounded-lg transition-colors"
              >
                {t.overview.startFirstEval}
              </button>
            </div>
          ) : (
            <div className="mt-1 divide-y divide-white/[0.05] flex-1">
              {runs.slice(0, 5).map((run) => {
                const dial = DIALECTS[run.targetDialect];
                const themeA = getScoreTheme(run.avgA);
                const themeB = getScoreTheme(run.avgB);
                const winnerText =
                  run.winner === 'A'
                    ? run.modelA.replace(' (Demo)', '')
                    : run.winner === 'B'
                    ? run.modelB.replace(' (Demo)', '')
                    : t.common.tie;

                return (
                  <button
                    key={run.id}
                    type="button"
                    onClick={() => onLoadRun(run)}
                    className="w-full py-2.5 px-2 -mx-2 rounded-lg even:bg-white/[0.015] hover:bg-white/[0.05] transition-colors flex items-center justify-between gap-4 text-start"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-slate-100 truncate">
                        {run.title}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                        <span>{isRtl ? dial.nameAr : dial.nameEn}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.common.winner}:{' '}
                          <span className="text-slate-200 font-medium">{winnerText}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {new Date(run.createdAt).toLocaleDateString(
                            isRtl ? 'ar' : 'en-US',
                            { month: 'short', day: 'numeric' }
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5 tabular-nums text-[12px] font-semibold">
                      <span className={themeA.textClass}>{run.avgA.toFixed(1)}</span>
                      <span className="text-slate-500">/</span>
                      <span className={themeB.textClass}>{run.avgB.toFixed(1)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
