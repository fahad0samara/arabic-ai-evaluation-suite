'use client';

import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  Github,
  Languages,
  Linkedin,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { EvalRun, Language, ModuleId } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { DIALECTS, DIALECT_ORDER, MODEL_BENCHMARKS } from '@/lib/synthetic-data';
import { getScoreTheme } from '@/lib/score-semantics';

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
    transition: { delay: i * 0.04, duration: 0.22, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function OverviewModule({ lang, t, runs, onNavigate, onLoadRun }: OverviewModuleProps) {
  const isRtl = lang === 'ar';

  const markerCount = useMemo(
    () => DIALECT_ORDER.reduce((sum, id) => sum + DIALECTS[id].markers.length, 0),
    []
  );

  const illustrativeTop = useMemo(
    () => [...MODEL_BENCHMARKS].sort((a, b) => b.avgScore - a.avgScore).slice(0, 3),
    []
  );

  const proofKpis = [
    {
      id: 'varieties',
      value: String(DIALECT_ORDER.length),
      label: t.guided.proofVarieties,
      sub: t.guided.proofVarietiesSub,
    },
    {
      id: 'markers',
      value: String(markerCount),
      label: t.guided.proofMarkers,
      sub: t.guided.proofMarkersSub,
    },
    {
      id: 'rubric',
      value: '6',
      label: t.guided.proofRubric,
      sub: t.guided.proofRubricSub,
    },
    {
      id: 'live-calls',
      value: '0',
      label: t.guided.proofLiveCalls,
      sub: t.guided.proofLiveCallsSub,
    },
  ];

  const steps: Array<{
    id: ModuleId;
    icon: React.ReactNode;
    title: string;
    desc: string;
    action: string;
  }> = [
    {
      id: 'dialect',
      icon: <Languages className="w-5 h-5 text-cyan-300" />,
      title: t.guided.step1Title,
      desc: t.guided.step1Desc,
      action: t.guided.step1Action,
    },
    {
      id: 'evaluator',
      icon: <Scale className="w-5 h-5 text-violet-300" />,
      title: t.guided.step2Title,
      desc: t.guided.step2Desc,
      action: t.guided.step2Action,
    },
    {
      id: 'rag',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-300" />,
      title: t.guided.step3Title,
      desc: t.guided.step3Desc,
      action: t.guided.step3Action,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Author identity — first screen, before any synthetic score (F1) */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="show"
        variants={FADE_UP}
        aria-label={t.author.name}
        className="glass-panel rounded-[12px] p-4 sm:p-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
          <div className="min-w-0 lg:max-w-md">
            <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
              {t.author.name}
            </h1>
            <p className="mt-1 text-[14px] font-medium text-cyan-200">{t.author.role}</p>
            <p className="mt-1.5 text-[13px] text-slate-300 leading-snug">{t.author.claim}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 no-print">
              <a
                href="https://github.com/fahad0samara"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 border border-violet-400/25 rounded-lg transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                {t.author.github}
              </a>
              <a
                href="https://cy.linkedin.com/in/fahad-samara"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.14] rounded-lg transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                {t.author.linkedin}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('methodology')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-200 hover:text-amber-100 bg-amber-500/[0.08] hover:bg-amber-500/[0.14] border border-amber-400/25 rounded-lg transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {t.author.methodologyLink}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 flex-1 min-w-0">
            <div className="rounded-[10px] border border-white/[0.08] bg-white/[0.025] p-3">
              <h2 className="text-[12px] font-semibold text-white">{t.author.builtLabel}</h2>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">{t.author.builtText}</p>
            </div>
            <div className="rounded-[10px] border border-amber-400/20 bg-amber-500/[0.05] p-3">
              <h2 className="text-[12px] font-semibold text-amber-100">{t.author.heuristicLabel}</h2>
              <p className="mt-1 text-[12.5px] leading-relaxed text-amber-100/85">
                {t.author.heuristicText}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Proof KPIs — real counts about the tool, not synthetic aggregates (F4) */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
        {proofKpis.map((kpi, idx) => (
          <motion.div
            key={kpi.id}
            custom={idx + 1}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="glass-panel glass-panel-hover rounded-[12px] px-3.5 py-3 min-w-0"
          >
            <div className="text-[28px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-white">
              {kpi.value}
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-slate-100">{kpi.label}</div>
            <div className="mt-0.5 text-[11px] leading-snug text-slate-400">{kpi.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Guided proof path (F12) */}
      <motion.section
        custom={5}
        initial="hidden"
        animate="show"
        variants={FADE_UP}
        aria-label={t.guided.title}
        className="glass-panel rounded-[12px] p-4 sm:p-5"
      >
        <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-white">
          {t.guided.title}
        </h2>
        <p className="mt-1 text-[13px] text-slate-300">{t.guided.subtitle}</p>

        <ol className="mt-4 grid md:grid-cols-3 gap-3 list-none">
          {steps.map((step, idx) => (
            <li
              key={step.id}
              className="rounded-[10px] border border-white/[0.08] bg-white/[0.025] p-3.5 flex flex-col"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-8 h-8 rounded-lg border border-white/[0.1] bg-white/[0.04] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
                <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                  {idx + 1} / 3
                </span>
              </div>
              <h3 className="mt-2.5 text-[14px] font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300 flex-1">{step.desc}</p>
              <button
                type="button"
                onClick={() => onNavigate(step.id)}
                className="mt-3 self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 border border-violet-400/25 rounded-lg transition-colors no-print"
              >
                {step.action}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Recent runs + demoted illustrative strip (F2: below proof, labeled, whole numbers) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <motion.section
          custom={6}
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
                      <div className="text-[13px] font-medium text-slate-100 truncate">{run.title}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                        <span>{isRtl ? dial.nameAr : dial.nameEn}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.common.winner}:{' '}
                          <span className="text-slate-200 font-medium">{winnerText}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {new Date(run.createdAt).toLocaleDateString(isRtl ? 'ar' : 'en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5 tabular-nums text-[12px] font-semibold">
                      <span className={themeA.textClass}>{Math.round(run.avgA)}</span>
                      <span className="text-slate-500">/</span>
                      <span className={themeB.textClass}>{Math.round(run.avgB)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </motion.section>

        <motion.section
          custom={7}
          initial="hidden"
          animate="show"
          variants={FADE_UP}
          aria-label={t.guided.illustrativeTitle}
          className="lg:col-span-5 glass-panel rounded-[12px] p-4 flex flex-col min-w-0"
        >
          <h2 className="section-label">{t.guided.illustrativeTitle}</h2>
          <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
            {t.guided.illustrativeDesc}
          </p>
          <ul className="mt-3 space-y-2">
            {illustrativeTop.map((model) => (
              <li
                key={model.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2"
              >
                <span className="text-[13px] font-medium text-slate-100 truncate">
                  {model.name.replace(' (Demo)', '')}
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-medium uppercase tracking-wide text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded px-1.5 py-0.5">
                    {t.guided.illustrativeTag}
                  </span>
                  <span className="tabular-nums text-[13px] font-semibold text-slate-200">
                    {Math.round(model.avgScore)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onNavigate('benchmarks')}
            className="mt-3 self-start inline-flex items-center gap-1.5 text-[12px] font-medium text-cyan-300 hover:text-cyan-200 no-print"
          >
            {t.guided.seeFullBenchmarks}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </motion.section>
      </div>
    </div>
  );
}
