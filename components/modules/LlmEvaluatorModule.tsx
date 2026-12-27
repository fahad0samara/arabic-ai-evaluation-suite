'use client';

import React, { useMemo } from 'react';
import { RotateCcw, Save, Sparkles, Trophy } from 'lucide-react';
import type {
  DialectId,
  EvalRun,
  Language,
  RubricKey,
  RubricScores,
} from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { DIALECTS, DIALECT_ORDER, EVAL_PRESETS } from '@/lib/synthetic-data';
import { averageRubric, computeWordDiff } from '@/lib/heuristics';
import { getScoreTheme } from '@/lib/score-semantics';

const RUBRIC_KEYS: RubricKey[] = [
  'fluency',
  'accuracy',
  'dialectFit',
  'safety',
  'coherence',
  'instructionFollowing',
];

export interface EvaluatorDraft {
  title: string;
  prompt: string;
  targetDialect: DialectId;
  modelA: string;
  modelB: string;
  responseA: string;
  responseB: string;
  autoScoresA: RubricScores;
  autoScoresB: RubricScores;
  scoresA: RubricScores;
  scoresB: RubricScores;
  manualOverrideA: boolean;
  manualOverrideB: boolean;
}

interface LlmEvaluatorModuleProps {
  lang: Language;
  t: Translations;
  draft: EvaluatorDraft;
  onUpdateDraft: (next: EvaluatorDraft) => void;
  onLoadPreset: (presetId: string) => void;
  onRecomputeAuto: () => void;
  onSaveRun: (run: EvalRun) => void;
}

export function LlmEvaluatorModule({
  lang,
  t,
  draft,
  onUpdateDraft,
  onLoadPreset,
  onRecomputeAuto,
  onSaveRun,
}: LlmEvaluatorModuleProps) {
  const avgA = useMemo(() => averageRubric(draft.scoresA), [draft.scoresA]);
  const avgB = useMemo(() => averageRubric(draft.scoresB), [draft.scoresB]);
  const diffVal = Number((avgA - avgB).toFixed(1));
  const winner: 'A' | 'B' | 'Tie' =
    Math.abs(diffVal) < 1.5 ? 'Tie' : diffVal > 0 ? 'A' : 'B';

  const diff = useMemo(
    () => computeWordDiff(draft.responseA, draft.responseB),
    [draft.responseA, draft.responseB]
  );

  const handleSliderChange = (side: 'A' | 'B', key: RubricKey, value: number) => {
    if (side === 'A') {
      onUpdateDraft({
        ...draft,
        scoresA: { ...draft.scoresA, [key]: value },
        manualOverrideA: true,
      });
    } else {
      onUpdateDraft({
        ...draft,
        scoresB: { ...draft.scoresB, [key]: value },
        manualOverrideB: true,
      });
    }
  };

  const handleResetSide = (side: 'A' | 'B') => {
    if (side === 'A') {
      onUpdateDraft({
        ...draft,
        scoresA: { ...draft.autoScoresA },
        manualOverrideA: false,
      });
    } else {
      onUpdateDraft({
        ...draft,
        scoresB: { ...draft.autoScoresB },
        manualOverrideB: false,
      });
    }
  };

  const handleSave = () => {
    const newRun: EvalRun = {
      id: `run-${Date.now()}`,
      createdAt: new Date().toISOString(),
      title: draft.title || draft.prompt.slice(0, 46) || 'Untitled evaluation',
      prompt: draft.prompt,
      targetDialect: draft.targetDialect,
      modelA: draft.modelA || 'Response A',
      modelB: draft.modelB || 'Response B',
      responseA: draft.responseA,
      responseB: draft.responseB,
      autoScoresA: { ...draft.autoScoresA },
      autoScoresB: { ...draft.autoScoresB },
      scoresA: { ...draft.scoresA },
      scoresB: { ...draft.scoresB },
      manualOverrideA: draft.manualOverrideA,
      manualOverrideB: draft.manualOverrideB,
      avgA,
      avgB,
      winner,
    };
    onSaveRun(newRun);
  };

  const wordCountA = draft.responseA.trim().split(/\s+/).filter(Boolean).length;
  const wordCountB = draft.responseB.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
            {t.evaluator.title}
          </h1>
          <p className="mt-1.5 text-[13px] text-slate-300 max-w-2xl leading-snug">
            {t.evaluator.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRecomputeAuto}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.12] rounded-lg transition-colors whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>{t.evaluator.autoScoreBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 border border-violet-400/25 rounded-lg transition-colors whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{t.evaluator.saveRunBtn}</span>
          </button>
        </div>
      </div>

      {/* Presets + Prompt */}
      <div className="glass-panel rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 me-1">{t.evaluator.presetsLabel}:</span>
            {EVAL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onLoadPreset(preset.id)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900/70 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/70 transition-colors whitespace-nowrap"
              >
                {lang === 'ar' ? preset.titleAr : preset.titleEn}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
            <span>{t.evaluator.targetDialect}</span>
            <select
              value={draft.targetDialect}
              onChange={(e) =>
                onUpdateDraft({ ...draft, targetDialect: e.target.value as DialectId })
              }
              className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-cyan-400"
            >
              {DIALECT_ORDER.map((id) => (
                <option key={id} value={id}>
                  {lang === 'ar' ? DIALECTS[id].nameAr : DIALECTS[id].nameEn}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <label htmlFor="eval-prompt" className="block text-xs font-medium text-slate-400 mb-1.5">
            {t.evaluator.promptLabel}
          </label>
          <textarea
            id="eval-prompt"
            dir="auto"
            rows={2}
            value={draft.prompt}
            onChange={(e) => onUpdateDraft({ ...draft, prompt: e.target.value })}
            placeholder={t.evaluator.promptPlaceholder}
            className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-violet-400 outline-none resize-y"
          />
        </div>
      </div>

      {/* Side-by-Side Response Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-panel rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-violet-500 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-white whitespace-nowrap">
                {t.evaluator.responseALabel}
              </span>
              <input
                aria-label={`${t.evaluator.responseALabel} ${t.evaluator.modelNameLabel}`}
                value={draft.modelA}
                onChange={(e) => onUpdateDraft({ ...draft, modelA: e.target.value })}
                className="min-w-0 flex-1 bg-slate-900/70 border border-slate-700/70 rounded px-2 py-1 text-xs text-slate-200 outline-none focus:border-violet-400"
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
              {wordCountA} {t.common.words}
            </span>
          </div>
          <textarea
            dir="auto"
            rows={6}
            value={draft.responseA}
            onChange={(e) => onUpdateDraft({ ...draft, responseA: e.target.value })}
            className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-3.5 py-3 text-slate-100 focus:border-violet-400 outline-none resize-y"
          />
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {draft.manualOverrideA ? t.evaluator.manualOverride : t.evaluator.autoScored}
            </span>
            {draft.manualOverrideA && (
              <button
                type="button"
                onClick={() => handleResetSide('A')}
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
              >
                <RotateCcw className="w-3 h-3" />
                {t.evaluator.resetAuto}
              </button>
            )}
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-white whitespace-nowrap">
                {t.evaluator.responseBLabel}
              </span>
              <input
                aria-label={`${t.evaluator.responseBLabel} ${t.evaluator.modelNameLabel}`}
                value={draft.modelB}
                onChange={(e) => onUpdateDraft({ ...draft, modelB: e.target.value })}
                className="min-w-0 flex-1 bg-slate-900/70 border border-slate-700/70 rounded px-2 py-1 text-xs text-slate-200 outline-none focus:border-cyan-400"
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
              {wordCountB} {t.common.words}
            </span>
          </div>
          <textarea
            dir="auto"
            rows={6}
            value={draft.responseB}
            onChange={(e) => onUpdateDraft({ ...draft, responseB: e.target.value })}
            className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-3.5 py-3 text-slate-100 focus:border-cyan-400 outline-none resize-y"
          />
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {draft.manualOverrideB ? t.evaluator.manualOverride : t.evaluator.autoScored}
            </span>
            {draft.manualOverrideB && (
              <button
                type="button"
                onClick={() => handleResetSide('B')}
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
              >
                <RotateCcw className="w-3 h-3" />
                {t.evaluator.resetAuto}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Verdict Summary */}
      <div className="glass-panel rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-violet-300" />
          </div>
          <div>
            <div className="text-xs text-slate-400">{t.evaluator.verdictTitle}</div>
            <div className="text-lg font-semibold text-white">
              {winner === 'A'
                ? `${t.evaluator.winnerA} · ${draft.modelA}`
                : winner === 'B'
                ? `${t.evaluator.winnerB} · ${draft.modelB}`
                : t.evaluator.winnerTie}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 font-mono tabular-nums">
          <div className="text-end">
            <div className="text-[11px] text-slate-300">{draft.modelA}</div>
            <div className={`text-2xl font-semibold ${getScoreTheme(avgA).textClass}`}>{Math.round(avgA)}</div>
          </div>
          <div className="text-slate-500 text-sm">vs</div>
          <div className="text-end">
            <div className="text-[11px] text-slate-300">{draft.modelB}</div>
            <div className={`text-2xl font-semibold ${getScoreTheme(avgB).textClass}`}>{Math.round(avgB)}</div>
          </div>
          <div className="hidden sm:block ps-4 border-s border-slate-800 text-end">
            <div className="text-[11px] text-slate-500">{t.evaluator.margin}</div>
            <div className="text-base font-medium text-emerald-300">
              {Math.round(Math.abs(diffVal))} pts
            </div>
          </div>
        </div>
      </div>

      {/* Rubric Sliders */}
      <div className="glass-panel rounded-xl p-5 space-y-5">
        <div className="pb-3 border-b border-slate-800/80">
          <h2 className="text-base font-semibold text-white">{t.evaluator.rubricTitle}</h2>
          <p className="mt-0.5 text-xs text-slate-400">{t.evaluator.rubricDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          {RUBRIC_KEYS.map((key) => {
            const meta = t.evaluator.rubrics[key];
            return (
              <div key={key} className="space-y-2.5 pb-3 border-b border-slate-800/50 md:border-b-0 md:pb-0">
                <div>
                  <div className="text-sm font-medium text-slate-100">{meta.label}</div>
                  <div className="text-xs text-slate-500">{meta.desc}</div>
                </div>

                <div className="grid grid-cols-[1fr_42px] items-center gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-mono text-violet-300 w-3">A</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={draft.scoresA[key]}
                      onChange={(e) => handleSliderChange('A', key, Number(e.target.value))}
                      style={{ '--slider-accent': '#8b5cf6' } as React.CSSProperties}
                      className="eval-slider w-full"
                      aria-label={`${meta.label} Response A`}
                    />
                  </div>
                  <span className="text-xs font-mono tabular-nums text-end text-white">
                    {draft.scoresA[key]}
                  </span>
                </div>

                <div className="grid grid-cols-[1fr_42px] items-center gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-mono text-cyan-300 w-3">B</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={draft.scoresB[key]}
                      onChange={(e) => handleSliderChange('B', key, Number(e.target.value))}
                      style={{ '--slider-accent': '#22d3ee' } as React.CSSProperties}
                      className="eval-slider w-full"
                      aria-label={`${meta.label} Response B`}
                    />
                  </div>
                  <span className="text-xs font-mono tabular-nums text-end text-white">
                    {draft.scoresB[key]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Token Diff */}
      <div className="glass-panel rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
          <div>
            <h2 className="text-base font-semibold text-white">{t.evaluator.diffTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-400">{t.evaluator.diffDesc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-violet-500/40" aria-hidden="true" />
              {t.evaluator.diffRemoved}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500/40" aria-hidden="true" />
              {t.evaluator.diffAdded}
            </span>
            <span className="font-mono tabular-nums text-slate-500">
              {diff.sharedCount} {t.evaluator.diffShared}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div
            dir="auto"
            className="font-arabic rounded-lg bg-slate-950/60 border border-white/[0.08] p-4 text-slate-300"
          >
            {diff.tokensA.map((tok, i) => (
              <span
                key={`a-${i}`}
                className={
                  tok.status === 'removed'
                    ? 'bg-violet-500/25 text-violet-100 rounded px-1 mx-0.5'
                    : 'mx-0.5'
                }
              >
                {tok.text}{' '}
              </span>
            ))}
          </div>
          <div
            dir="auto"
            className="font-arabic rounded-lg bg-slate-950/60 border border-white/[0.08] p-4 text-slate-300"
          >
            {diff.tokensB.map((tok, i) => (
              <span
                key={`b-${i}`}
                className={
                  tok.status === 'added'
                    ? 'bg-cyan-500/22 text-cyan-100 rounded px-1 mx-0.5'
                    : 'mx-0.5'
                }
              >
                {tok.text}{' '}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
