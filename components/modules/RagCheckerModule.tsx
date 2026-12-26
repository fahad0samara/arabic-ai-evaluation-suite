'use client';

import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Language, RagAnalysisResult } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { RAG_PRESETS } from '@/lib/synthetic-data';
import { RadialScoreRing } from '@/components/ui/Charts';

interface RagCheckerModuleProps {
  lang: Language;
  t: Translations;
  source: string;
  answer: string;
  setSource: (v: string) => void;
  setAnswer: (v: string) => void;
  result: RagAnalysisResult | null;
  onCheck: () => void;
  onLoadPreset: (presetId: string) => void;
}

export function RagCheckerModule({
  lang,
  t,
  source,
  answer,
  setSource,
  setAnswer,
  result,
  onCheck,
  onLoadPreset,
}: RagCheckerModuleProps) {
  const ringColor = !result
    ? '#64748b'
    : result.groundedness >= 75
    ? '#10b981'
    : result.groundedness >= 45
    ? '#f59e0b'
    : '#f43f5e';

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {t.rag.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 max-w-2xl leading-relaxed">
            {t.rag.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onCheck}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{t.rag.checkBtn}</span>
        </button>
      </div>

      {/* Presets + Inputs */}
      <div className="glass-panel rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 me-1">{t.rag.presetsLabel}:</span>
          {RAG_PRESETS.map((preset) => (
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="rag-source" className="block text-xs font-medium text-slate-300">
              {t.rag.sourceLabel}
            </label>
            <textarea
              id="rag-source"
              dir="rtl"
              rows={6}
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder={t.rag.sourcePlaceholder}
              className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-3.5 py-3 text-sm leading-8 text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 outline-none resize-y"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="rag-answer" className="block text-xs font-medium text-slate-300">
              {t.rag.answerLabel}
            </label>
            <textarea
              id="rag-answer"
              dir="rtl"
              rows={6}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={t.rag.answerPlaceholder}
              className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-3.5 py-3 text-sm leading-8 text-slate-100 placeholder:text-slate-600 focus:border-violet-400 outline-none resize-y"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {!result || result.sentences.length === 0 ? (
        <div className="glass-panel rounded-xl p-10 text-center flex flex-col items-center">
          <ShieldCheck className="w-8 h-8 text-slate-600 mb-3" />
          <p className="text-sm font-medium text-slate-200">{t.rag.emptyTitle}</p>
          <p className="mt-1 text-xs text-slate-500 max-w-md">{t.rag.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Summary Ring */}
          <div className="xl:col-span-4 glass-panel rounded-xl p-6 flex flex-col items-center text-center gap-5">
            <RadialScoreRing
              value={result.groundedness}
              label={t.rag.groundednessLabel}
              size={148}
              color={ringColor}
            />

            <div className="w-full grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80">
              <div>
                <div className="text-xl font-semibold font-mono tabular-nums text-emerald-300">
                  {result.supportedCount}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{t.rag.supported}</div>
              </div>
              <div>
                <div className="text-xl font-semibold font-mono tabular-nums text-amber-300">
                  {result.partialCount}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{t.rag.partial}</div>
              </div>
              <div>
                <div className="text-xl font-semibold font-mono tabular-nums text-rose-300">
                  {result.unsupportedCount}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{t.rag.unsupported}</div>
              </div>
            </div>
          </div>

          {/* Sentence audit list */}
          <div className="xl:col-span-8 glass-panel rounded-xl p-5 space-y-4">
            <h2 className="text-base font-semibold text-white pb-3 border-b border-slate-800/80">
              {t.rag.sentenceAuditTitle}
            </h2>

            <div className="divide-y divide-slate-800/70">
              {result.sentences.map((item) => {
                const statusMeta =
                  item.verdict === 'Supported'
                    ? {
                        label: t.rag.supported,
                        color: 'text-emerald-300',
                        icon: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
                        bar: '#10b981',
                      }
                    : item.verdict === 'Partial'
                    ? {
                        label: t.rag.partial,
                        color: 'text-amber-300',
                        icon: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />,
                        bar: '#f59e0b',
                      }
                    : {
                        label: t.rag.unsupported,
                        color: 'text-rose-300',
                        icon: <XCircle className="w-4 h-4 text-rose-400 shrink-0" />,
                        bar: '#f43f5e',
                      };

                return (
                  <div key={item.index} className="py-4 first:pt-1 last:pb-1 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-xs font-medium">
                        {statusMeta.icon}
                        <span className={statusMeta.color}>{statusMeta.label}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-400 font-mono tabular-nums">
                          #{item.index + 1}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums">
                        <span className="text-slate-500">{t.rag.overlapLabel}</span>
                        <div className="w-20 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${item.overlapScore}%`, backgroundColor: statusMeta.bar }}
                          />
                        </div>
                        <span className="text-slate-200 w-9 text-end">{item.overlapScore}%</span>
                      </div>
                    </div>

                    <p dir="rtl" className="font-arabic text-base leading-8 text-slate-100">
                      {item.sentence}
                    </p>

                    {item.numericMismatch && (
                      <div className="text-xs text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.rag.numericWarning}</span>
                      </div>
                    )}

                    <div className="rounded-lg bg-slate-950/60 border border-slate-800/80 px-3.5 py-2.5 space-y-1.5">
                      <div className="text-[11px] font-medium text-slate-500">
                        {t.rag.evidenceLabel}
                      </div>
                      {item.evidenceSnippet ? (
                        <p dir="rtl" className="font-arabic text-xs leading-7 text-slate-300">
                          {item.evidenceSnippet}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-500 italic">{t.rag.noEvidence}</p>
                      )}

                      {item.matchedTerms.length > 0 && (
                        <div className="pt-1 text-[11px] text-slate-500">
                          <span>{t.rag.matchedTermsLabel}: </span>
                          <span dir="rtl" className="font-arabic text-cyan-300/90">
                            {item.matchedTerms.join('، ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
