'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Scale,
  Trash2,
} from 'lucide-react';
import type {
  DialectAnalysisResult,
  EvalRun,
  Language,
  ModuleId,
  RagAnalysisResult,
} from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import {
  DIALECTS,
  MODEL_BENCHMARKS,
  SYNTHETIC_DATASETS,
} from '@/lib/synthetic-data';
import { toCsvString, triggerDownload } from '@/lib/heuristics';

interface ReportsModuleProps {
  lang: Language;
  t: Translations;
  runs: EvalRun[];
  dialectResult: DialectAnalysisResult | null;
  ragResult: RagAnalysisResult | null;
  onLoadRun: (run: EvalRun) => void;
  onDeleteRun: (runId: string) => void;
  onClearHistory: () => void;
  onNavigate: (module: ModuleId) => void;
  onNotify: (msg: string, type?: 'info' | 'success' | 'warning') => void;
}

export function ReportsModule({
  lang,
  t,
  runs,
  dialectResult,
  ragResult,
  onLoadRun,
  onDeleteRun,
  onClearHistory,
  onNavigate,
  onNotify,
}: ReportsModuleProps) {
  const [includeBenchmarks, setIncludeBenchmarks] = useState(true);
  const [includeDialect, setIncludeDialect] = useState(true);
  const [includeEvaluator, setIncludeEvaluator] = useState(true);
  const [includeRag, setIncludeRag] = useState(true);
  const [includeDatasets, setIncludeDatasets] = useState(true);
  const [includeHistory, setIncludeHistory] = useState(true);
  const [format, setFormat] = useState<'text' | 'json' | 'csv'>('text');
  const [copied, setCopied] = useState(false);

  const reportPayload = useMemo(() => {
    const base: Record<string, unknown> = {
      suite: 'Arabic AI Evaluation Suite',
      disclaimer: 'SYNTHETIC DEMO DATA — heuristic local scoring, no live model calls',
      generatedAt: new Date().toISOString(),
    };
    if (includeBenchmarks) {
      base.benchmarks = MODEL_BENCHMARKS.map((m) => ({
        name: m.name,
        tier: m.tier,
        params: m.params,
        license: m.license,
        latencyMs: m.latencyMs,
        avgScore: m.avgScore,
        tasks: m.tasks,
      }));
    }
    if (includeDialect && dialectResult) {
      base.latestDialectAnalysis = {
        detectedDialect: dialectResult.detectedDialect,
        markerSharePct: Math.round(dialectResult.confidence),
        matchedMarkers: dialectResult.matches.map((m) => ({
          token: m.token,
          dialect: m.dialectId,
          weight: m.weight,
        })),
      };
    }
    if (includeEvaluator && runs[0]) {
      base.latestEvaluatorRun = {
        title: runs[0].title,
        targetDialect: runs[0].targetDialect,
        modelA: runs[0].modelA,
        modelB: runs[0].modelB,
        avgA: runs[0].avgA,
        avgB: runs[0].avgB,
        winner: runs[0].winner,
        scoresA: runs[0].scoresA,
        scoresB: runs[0].scoresB,
      };
    }
    if (includeRag && ragResult) {
      base.latestRagAudit = {
        lexicalSupportSharePct: ragResult.groundedness,
        supported: ragResult.supportedCount,
        partial: ragResult.partialCount,
        unsupported: ragResult.unsupportedCount,
      };
    }
    if (includeDatasets) {
      base.datasets = SYNTHETIC_DATASETS.map((d) => ({
        id: d.id,
        name: d.name,
        dialect: d.dialect,
        rows: d.rows,
        sizeMB: d.sizeMB,
        license: d.license,
        qualityScore: d.qualityScore,
      }));
    }
    if (includeHistory) {
      base.runHistory = runs.map((r) => ({
        id: r.id,
        createdAt: r.createdAt,
        title: r.title,
        targetDialect: r.targetDialect,
        modelA: r.modelA,
        modelB: r.modelB,
        avgA: r.avgA,
        avgB: r.avgB,
        winner: r.winner,
      }));
    }
    return base;
  }, [
    dialectResult,
    includeBenchmarks,
    includeDatasets,
    includeDialect,
    includeEvaluator,
    includeHistory,
    includeRag,
    ragResult,
    runs,
  ]);

  const previewContent = useMemo(() => {
    if (format === 'json') {
      return JSON.stringify(reportPayload, null, 2);
    }
    if (format === 'csv') {
      const rows: Array<Record<string, string | number>> = [];
      if (includeBenchmarks) {
        MODEL_BENCHMARKS.forEach((m) => {
          rows.push({
            section: 'benchmark',
            item: m.name,
            metric: 'avg_score',
            value: m.avgScore,
            detail: `${m.params} | ${m.license} | ${m.latencyMs}ms`,
          });
        });
      }
      if (includeDialect && dialectResult) {
        rows.push({
          section: 'dialect_detector',
          item: DIALECTS[dialectResult.detectedDialect].nameEn,
          metric: 'marker_share_pct',
          value: Math.round(dialectResult.confidence),
          detail: `${dialectResult.matches.length} matched markers`,
        });
      }
      if (includeRag && ragResult) {
        rows.push({
          section: 'rag_grounding',
          item: 'overall',
          metric: 'lexical_support_share_pct',
          value: ragResult.groundedness,
          detail: `S:${ragResult.supportedCount} P:${ragResult.partialCount} U:${ragResult.unsupportedCount}`,
        });
      }
      if (includeHistory) {
        runs.forEach((r) => {
          rows.push({
            section: 'eval_run',
            item: r.title,
            metric: 'avg_A_vs_B',
            value: `${r.avgA} / ${r.avgB}`,
            detail: `Winner: ${r.winner} (${r.modelA} vs ${r.modelB})`,
          });
        });
      }
      return toCsvString(rows);
    }

    // Plain text report
    const lines: string[] = [
      'ARABIC AI EVALUATION SUITE — REPORT',
      'SYNTHETIC DEMO DATA — heuristic local scoring, no live model calls',
      `Generated: ${new Date().toLocaleString('en-US')}`,
      '----------------------------------------------------------------',
    ];
    if (includeBenchmarks) {
      lines.push('', '[1] MODEL BENCHMARK SUMMARY');
      [...MODEL_BENCHMARKS]
        .sort((a, b) => b.avgScore - a.avgScore)
        .forEach((m, i) => {
          lines.push(
            `  ${i + 1}. ${m.name.padEnd(22)} Avg (illustrative): ${Math.round(m.avgScore)}%  |  MMLU: ${m.tasks.mmlu_ar}  Dialect: ${m.tasks.dialect_qa}  Trans: ${m.tasks.translation}  Tone (illustrative): ${Math.round(m.tasks.safety)}`
          );
        });
    }
    if (includeDialect && dialectResult) {
      lines.push('', '[2] LATEST DIALECT DETECTION');
      lines.push(
        `  Closest variety: ${DIALECTS[dialectResult.detectedDialect].nameEn} (marker share ${Math.round(dialectResult.confidence)}%)`
      );
      lines.push(`  Markers matched: ${dialectResult.matches.map((m) => m.token).join(', ') || 'none'}`);
    }
    if (includeEvaluator && runs[0]) {
      lines.push('', '[3] LATEST LLM EVALUATOR RUN');
      lines.push(`  Title: ${runs[0].title}`);
      lines.push(`  ${runs[0].modelA}: ${Math.round(runs[0].avgA)} vs ${runs[0].modelB}: ${Math.round(runs[0].avgB)}  -> Winner: ${runs[0].winner}`);
    }
    if (includeRag && ragResult) {
      lines.push('', '[4] LATEST RAG GROUNDING CHECK');
      lines.push(
        `  Lexical support share: ${ragResult.groundedness}% (Supported: ${ragResult.supportedCount}, Partial: ${ragResult.partialCount}, Unsupported: ${ragResult.unsupportedCount})`
      );
    }
    if (includeDatasets) {
      lines.push('', '[5] SYNTHETIC DATASETS CATALOG');
      SYNTHETIC_DATASETS.forEach((d) => {
        lines.push(`  - ${d.name} (${d.rows.toLocaleString()} rows, ${d.sizeMB} MB, ${d.license}, Q=${d.qualityScore})`);
      });
    }
    if (includeHistory) {
      lines.push('', `[6] SAVED RUN HISTORY (${runs.length})`);
      if (runs.length === 0) {
        lines.push('  No saved runs.');
      } else {
        runs.forEach((r) => {
          lines.push(`  - ${r.title} | ${Math.round(r.avgA)} / ${Math.round(r.avgB)} | Winner: ${r.winner}`);
        });
      }
    }
    return lines.join('\n');
  }, [
    dialectResult,
    format,
    includeBenchmarks,
    includeDatasets,
    includeDialect,
    includeEvaluator,
    includeHistory,
    includeRag,
    ragResult,
    reportPayload,
    runs,
  ]);

  const handleDownload = () => {
    const ext = format === 'json' ? 'json' : format === 'csv' ? 'csv' : 'txt';
    const mime =
      format === 'json'
        ? 'application/json;charset=utf-8'
        : format === 'csv'
        ? 'text/csv;charset=utf-8'
        : 'text/plain;charset=utf-8';
    triggerDownload(previewContent, `arabic-ai-eval-report.${ext}`, mime);
    onNotify(`Report downloaded (.${ext}).`, 'success');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewContent);
      setCopied(true);
      onNotify(t.common.copied, 'success');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Clipboard access unavailable in this browser.', 'warning');
    }
  };

  const checkboxes = [
    { label: t.reports.includeBenchmarks, checked: includeBenchmarks, set: setIncludeBenchmarks },
    { label: t.reports.includeDialect, checked: includeDialect, set: setIncludeDialect },
    { label: t.reports.includeEvaluator, checked: includeEvaluator, set: setIncludeEvaluator },
    { label: t.reports.includeRag, checked: includeRag, set: setIncludeRag },
    { label: t.reports.includeDatasets, checked: includeDatasets, set: setIncludeDatasets },
    { label: t.reports.includeHistory, checked: includeHistory, set: setIncludeHistory },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
          {t.reports.title}
        </h1>
        <p className="mt-1.5 text-[13px] text-slate-300 max-w-2xl leading-snug">
          {t.reports.subtitle}
        </p>
      </div>

      {/* Builder + Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-4 glass-panel rounded-xl p-5 flex flex-col gap-4">
          <div className="pb-3 border-b border-slate-800/80">
            <h2 className="text-base font-semibold text-white">{t.reports.builderTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-400">{t.reports.builderDesc}</p>
          </div>

          <div className="space-y-2.5 flex-1">
            {checkboxes.map((cb) => (
              <label
                key={cb.label}
                className="flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer hover:text-white"
              >
                <input
                  type="checkbox"
                  checked={cb.checked}
                  onChange={(e) => cb.set(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-900 accent-violet-500"
                />
                <span>{cb.label}</span>
              </label>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 space-y-3">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800">
              {([
                ['text', t.reports.formatText],
                ['json', t.reports.formatJson],
                ['csv', t.reports.formatCsv],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFormat(key)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    format === key ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>{t.reports.downloadReport}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
                aria-label={t.reports.copyReport}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-8 glass-panel rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Preview (.{format === 'text' ? 'txt' : format})</span>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {previewContent.length.toLocaleString()} {t.common.chars}
            </span>
          </div>
          <pre
            dir="ltr"
            className="mt-3 flex-1 min-h-[260px] max-h-[380px] overflow-auto rounded-lg bg-slate-950/75 border border-slate-800/90 p-4 text-xs font-mono leading-relaxed text-slate-200 whitespace-pre"
          >
            {previewContent}
          </pre>
        </div>
      </div>

      {/* Run History Manager */}
      <div className="glass-panel rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
          <div>
            <h2 className="text-base font-semibold text-white">
              {t.reports.historyTitle} ({runs.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">{t.reports.historyDesc}</p>
          </div>
          {runs.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.reports.clearHistory}</span>
            </button>
          )}
        </div>

        {runs.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center">
            <Scale className="w-8 h-8 text-slate-600 mb-3" />
            <p className="text-sm font-medium text-slate-200">{t.reports.emptyHistoryTitle}</p>
            <p className="mt-1 text-xs text-slate-500 max-w-sm">
              {t.reports.emptyHistoryDesc}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('evaluator')}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg"
            >
              <span>{t.reports.goToEvaluator}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="overflow-auto max-h-[420px] mt-2">
            <table className="w-full border-collapse text-start">
              <thead className="sticky top-0 z-10 bg-[#0d1421]/95 backdrop-blur-sm">
                <tr className="border-b border-white/[0.08] text-[11px] font-medium text-slate-300">
                  <th className="py-2.5 pe-3 text-start">Run</th>
                  <th className="py-2.5 px-3 text-start">{t.common.dialect}</th>
                  <th className="py-2.5 px-3 text-end">A / B</th>
                  <th className="py-2.5 px-3 text-start">{t.common.winner}</th>
                  <th className="py-2.5 px-3 text-end hidden sm:table-cell">{t.common.date}</th>
                  <th className="py-2.5 ps-3 text-end">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-xs">
                {runs.map((run) => {
                  const dial = DIALECTS[run.targetDialect];
                  return (
                    <tr key={run.id} className="even:bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                      <td className="py-3 pe-3">
                        <div className="font-medium text-slate-100">{run.title}</div>
                        <div className="text-[11px] text-slate-500">
                          {run.modelA} vs {run.modelB}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-400 whitespace-nowrap">
                        {lang === 'ar' ? dial.nameAr : dial.nameEn}
                      </td>
                      <td className="py-3 px-3 text-end font-mono tabular-nums text-slate-200 whitespace-nowrap">
                        {Math.round(run.avgA)} / {Math.round(run.avgB)}
                      </td>
                      <td className="py-3 px-3 text-cyan-300 font-medium whitespace-nowrap">
                        {run.winner === 'A'
                          ? run.modelA
                          : run.winner === 'B'
                          ? run.modelB
                          : t.common.tie}
                      </td>
                      <td className="py-3 px-3 text-end font-mono tabular-nums text-slate-500 hidden sm:table-cell whitespace-nowrap">
                        {new Date(run.createdAt).toLocaleDateString(
                          lang === 'ar' ? 'ar' : 'en-US',
                          { year: 'numeric', month: 'short', day: 'numeric' }
                        )}
                      </td>
                      <td className="py-3 ps-3 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onLoadRun(run)}
                            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                          >
                            {t.reports.loadIntoEvaluator}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRun(run.id)}
                            className="p-1.5 rounded text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                            aria-label={t.common.delete}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
