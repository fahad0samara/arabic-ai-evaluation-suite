'use client';

import React, { useMemo, useState } from 'react';
import { Languages, Sparkles, Trash2 } from 'lucide-react';
import type { DialectAnalysisResult, DialectId, DialectMatch, Language } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { DIALECTS, DIALECT_ORDER } from '@/lib/synthetic-data';
import { HorizontalBar } from '@/components/ui/Charts';

interface DialectDetectorModuleProps {
  lang: Language;
  t: Translations;
  inputText: string;
  setInputText: (val: string) => void;
  result: DialectAnalysisResult | null;
  onAnalyze: (overrideText?: string) => void;
  onSelectSample: (dialectId: DialectId) => void;
}

export function DialectDetectorModule({
  lang,
  t,
  inputText,
  setInputText,
  result,
  onAnalyze,
  onSelectSample,
}: DialectDetectorModuleProps) {
  const [selectedMatch, setSelectedMatch] = useState<DialectMatch | null>(null);

  const wordCount = useMemo(
    () => inputText.trim().split(/\s+/).filter(Boolean).length,
    [inputText]
  );

  // Build inline highlighted text spans
  const highlightedSegments = useMemo(() => {
    if (!result || !result.inputText) return [];
    const text = result.inputText;
    const matches = [...result.matches].sort((a, b) => a.start - b.start);
    const segments: Array<{ text: string; match?: DialectMatch }> = [];
    let cursor = 0;

    for (const m of matches) {
      if (m.start < cursor) continue;
      if (m.start > cursor) {
        segments.push({ text: text.slice(cursor, m.start) });
      }
      segments.push({ text: text.slice(m.start, m.end), match: m });
      cursor = m.end;
    }
    if (cursor < text.length) {
      segments.push({ text: text.slice(cursor) });
    }
    return segments;
  }, [result]);

  const detectedDef = result ? DIALECTS[result.detectedDialect] : null;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
          {t.dialect.title}
        </h1>
        <p className="mt-1.5 text-[13px] text-slate-300 max-w-2xl leading-snug">
          {t.dialect.subtitle}
        </p>
      </div>

      {/* Input & Sample Chips */}
      <div className="glass-panel rounded-[12px] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="dialect-input" className="text-sm font-medium text-slate-200">
            {t.dialect.inputLabel}
          </label>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {wordCount} {t.common.words} · {inputText.length} {t.common.chars}
          </span>
        </div>

        <textarea
          id="dialect-input"
          dir="auto"
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t.dialect.inputPlaceholder}
          className="font-arabic w-full rounded-lg bg-slate-950/70 border border-slate-700/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 outline-none resize-y"
        />

        <div className="space-y-2">
          <div className="text-xs text-slate-400">{t.dialect.samplesLabel}</div>
          <div className="flex flex-wrap gap-2">
            {DIALECT_ORDER.map((id) => {
              const def = DIALECTS[id];
              const isCurrent = result?.detectedDialect === id && result.inputText === def.sample;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSelectedMatch(null);
                    onSelectSample(id);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'bg-slate-800 text-white border-cyan-400/60'
                      : 'bg-slate-900/60 text-slate-300 border-slate-700/70 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-sm shrink-0"
                    style={{ backgroundColor: def.color }}
                    aria-hidden="true"
                  />
                  <span>{lang === 'ar' ? def.nameAr : def.nameEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setSelectedMatch(null);
              onAnalyze();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.dialect.analyzeBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setInputText('');
              setSelectedMatch(null);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 rounded-lg transition-colors whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.common.clear}</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {!result || !result.inputText ? (
        <div className="glass-panel rounded-xl p-10 text-center flex flex-col items-center">
          <Languages className="w-8 h-8 text-slate-600 mb-3" />
          <p className="text-sm font-medium text-slate-200">{t.dialect.emptyTitle}</p>
          <p className="mt-1 text-xs text-slate-500 max-w-md">{t.dialect.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Primary result + inline highlights */}
          <div className="xl:col-span-7 space-y-4">
            <div className="glass-panel glass-panel-hover rounded-[12px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">{t.dialect.detectedLabel}</div>
                <div className="mt-1 flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-sm shrink-0"
                    style={{ backgroundColor: detectedDef?.color }}
                    aria-hidden="true"
                  />
                  <span className="text-xl font-semibold text-white">
                    {detectedDef ? (lang === 'ar' ? detectedDef.nameAr : detectedDef.nameEn) : ''}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {detectedDef ? (lang === 'ar' ? detectedDef.regionAr : detectedDef.regionEn) : ''}
                  {' · '}
                  <span className="font-mono tabular-nums">{result.matches.length}</span> markers
                </div>
              </div>
              <div className="sm:text-end">
                <div className="text-xs text-slate-400">{t.dialect.confidenceLabel}</div>
                <div className="mt-1 text-3xl font-semibold font-mono tabular-nums text-cyan-300">
                  {Math.round(result.confidence)}%
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-5 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {t.dialect.highlightedTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {t.dialect.highlightedDesc}
                </p>
              </div>

              <div
                dir="auto"
                className="font-arabic text-slate-100 rounded-lg bg-slate-950/60 border border-white/[0.08] px-4 py-4 min-h-[110px]"
              >
                {highlightedSegments.map((seg, i) => {
                  if (!seg.match) return <span key={i}>{seg.text}</span>;
                  const def = DIALECTS[seg.match.dialectId];
                  const isActive =
                    selectedMatch?.start === seg.match.start &&
                    selectedMatch?.end === seg.match.end;
                  return (
                    <button
                      key={`${seg.match.start}-${i}`}
                      type="button"
                      onClick={() => setSelectedMatch(seg.match || null)}
                      onMouseEnter={() => setSelectedMatch(seg.match || null)}
                      title={`${lang === 'ar' ? def.nameAr : def.nameEn} — ${
                        lang === 'ar' ? seg.match.noteAr : seg.match.noteEn
                      }`}
                      style={{
                        backgroundColor: `${def.color}28`,
                        borderBottomColor: def.color,
                      }}
                      className={`inline rounded px-1.5 py-0.5 mx-0.5 border-b-2 text-white transition-transform cursor-pointer ${
                        isActive ? 'ring-1 ring-white/70' : ''
                      }`}
                    >
                      {seg.text}
                    </button>
                  );
                })}
              </div>

              {selectedMatch && (
                <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: DIALECTS[selectedMatch.dialectId].color }}
                      aria-hidden="true"
                    />
                    <span dir="auto" className="font-arabic font-semibold text-white">
                      {selectedMatch.token}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300 font-medium">
                      {lang === 'ar'
                        ? DIALECTS[selectedMatch.dialectId].nameAr
                        : DIALECTS[selectedMatch.dialectId].nameEn}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-400">
                      {lang === 'ar' ? selectedMatch.noteAr : selectedMatch.noteEn}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-cyan-300 shrink-0">
                    w={selectedMatch.weight.toFixed(2)}
                  </span>
                </div>
              )}

              {result.matches.length === 0 && (
                <p className="text-xs text-amber-300/90">{t.dialect.noMarkers}</p>
              )}

              <div className="pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-medium text-slate-500 mb-2">
                  {t.dialect.legendTitle}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
                  {DIALECT_ORDER.map((id) => (
                    <span key={id} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className="w-2 h-2 rounded-sm"
                        style={{ backgroundColor: DIALECTS[id].color }}
                        aria-hidden="true"
                      />
                      <span>{lang === 'ar' ? DIALECTS[id].nameAr : DIALECTS[id].nameEn}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Marker-share distribution bars */}
          <div className="xl:col-span-5 glass-panel rounded-xl p-5 flex flex-col">
            <h2 className="text-base font-semibold text-white pb-4 border-b border-slate-800/80">
              {t.dialect.distributionTitle}
            </h2>
            <div className="mt-4 space-y-3.5 flex-1">
              {result.scores.map((row, idx) => {
                const def = DIALECTS[row.dialectId];
                return (
                  <HorizontalBar
                    key={row.dialectId}
                    label={lang === 'ar' ? def.nameAr : def.nameEn}
                    value={row.confidence}
                    color={def.color}
                    highlight={idx === 0}
                    meta={row.matchCount > 0 ? `${row.matchCount}×` : undefined}
                  />
                );
              })}
            </div>
          </div>

          {/* Marker breakdown table */}
          {result.matches.length > 0 && (
            <div className="xl:col-span-12 glass-panel rounded-xl p-5">
              <h2 className="text-base font-semibold text-white pb-3 border-b border-slate-800/80">
                {t.dialect.markerTableTitle}
              </h2>
              <div className="overflow-auto max-h-[340px] mt-2">
                <table className="w-full text-start border-collapse">
                  <thead className="sticky top-0 z-10 bg-[#0d1421]/95 backdrop-blur-sm">
                    <tr className="border-b border-white/[0.08] text-[11px] font-medium text-slate-300">
                      <th className="py-2.5 pe-3 text-start">{t.dialect.markerWord}</th>
                      <th className="py-2.5 px-3 text-start">{t.dialect.matchedDialect}</th>
                      <th className="py-2.5 px-3 text-end">{t.dialect.weight}</th>
                      <th className="py-2.5 ps-3 text-start">{t.dialect.explanation}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.05] text-sm">
                    {result.matches.map((m, idx) => {
                      const def = DIALECTS[m.dialectId];
                      return (
                        <tr
                          key={`${m.start}-${idx}`}
                          className="even:bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                        >
                          <td className="py-2.5 pe-3 font-arabic font-semibold text-white" dir="auto">
                            {m.token}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap text-xs text-slate-200">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-sm"
                                style={{ backgroundColor: def.color }}
                                aria-hidden="true"
                              />
                              {lang === 'ar' ? def.nameAr : def.nameEn}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-end font-mono tabular-nums text-xs text-cyan-300">
                            {m.weight.toFixed(2)}
                          </td>
                          <td className="py-2.5 ps-3 text-xs text-slate-400">
                            {lang === 'ar' ? m.noteAr : m.noteEn}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
