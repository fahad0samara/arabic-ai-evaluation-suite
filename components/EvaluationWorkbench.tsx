'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  Database,
  Download,
  FileText,
  Globe2,
  Languages,
  LayoutDashboard,
  Menu,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  DialectAnalysisResult,
  DialectId,
  EvalRun,
  Language,
  ModuleId,
  RagAnalysisResult,
  ToastItem,
} from '@/types/eval';
import { TRANSLATIONS } from '@/lib/i18n';
import {
  DIALECTS,
  EVAL_PRESETS,
  INITIAL_RUNS,
  MODEL_BENCHMARKS,
  RAG_PRESETS,
  SYNTHETIC_DATASETS,
} from '@/lib/synthetic-data';
import {
  checkRagGrounding,
  detectDialect,
  scoreResponseHeuristically,
  toCsvString,
  triggerDownload,
} from '@/lib/heuristics';
import { OverviewModule } from '@/components/modules/OverviewModule';
import { DialectDetectorModule } from '@/components/modules/DialectDetectorModule';
import {
  type EvaluatorDraft,
  LlmEvaluatorModule,
} from '@/components/modules/LlmEvaluatorModule';
import { BenchmarkExplorerModule } from '@/components/modules/BenchmarkExplorerModule';
import { RagCheckerModule } from '@/components/modules/RagCheckerModule';
import { DatasetsModule } from '@/components/modules/DatasetsModule';
import { ReportsModule } from '@/components/modules/ReportsModule';
import { CommandPalette } from '@/components/CommandPalette';
import { ToastContainer } from '@/components/ui/ToastContainer';

const STORAGE_KEY_RUNS = 'arabic-ai-eval-suite-runs-v1';

const NAV_ITEMS: Array<{ id: ModuleId; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'dialect', icon: Languages },
  { id: 'evaluator', icon: Scale },
  { id: 'benchmarks', icon: BarChart3 },
  { id: 'rag', icon: ShieldCheck },
  { id: 'datasets', icon: Database },
  { id: 'reports', icon: FileText },
];

function createDraftFromPreset(presetIndex: number): EvaluatorDraft {
  const p = EVAL_PRESETS[presetIndex] || EVAL_PRESETS[0];
  const autoA = scoreResponseHeuristically(p.prompt, p.responseA, p.targetDialect);
  const autoB = scoreResponseHeuristically(p.prompt, p.responseB, p.targetDialect);
  return {
    title: p.titleEn,
    prompt: p.prompt,
    targetDialect: p.targetDialect,
    modelA: p.modelA,
    modelB: p.modelB,
    responseA: p.responseA,
    responseB: p.responseB,
    autoScoresA: autoA,
    autoScoresB: autoB,
    scoresA: { ...autoA },
    scoresB: { ...autoB },
    manualOverrideA: false,
    manualOverrideB: false,
  };
}

export function EvaluationWorkbench() {
  const [lang, setLang] = useState<Language>('en');
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Persisted run history
  const [runs, setRuns] = useState<EvalRun[]>(INITIAL_RUNS);
  const [runsLoaded, setRunsLoaded] = useState(false);

  // Dialect detector state
  const [dialectText, setDialectText] = useState(DIALECTS.levantine.sample);
  const [dialectResult, setDialectResult] = useState<DialectAnalysisResult | null>(() =>
    detectDialect(DIALECTS.levantine.sample)
  );

  // Evaluator draft state
  const [evalDraft, setEvalDraft] = useState<EvaluatorDraft>(() => createDraftFromPreset(0));

  // RAG grounding state
  const [ragSource, setRagSource] = useState(RAG_PRESETS[0].source);
  const [ragAnswer, setRagAnswer] = useState(RAG_PRESETS[0].answer);
  const [ragResult, setRagResult] = useState<RagAnalysisResult | null>(() =>
    checkRagGrounding(RAG_PRESETS[0].source, RAG_PRESETS[0].answer)
  );

  const t = TRANSLATIONS[lang];

  // Hydrate runs from localStorage without synchronous setState in effect
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY_RUNS);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setRuns(parsed);
          }
        }
      } catch {
        // Ignore storage access errors
      } finally {
        setRunsLoaded(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Persist runs to localStorage
  useEffect(() => {
    if (!runsLoaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_RUNS, JSON.stringify(runs));
    } catch {
      // Ignore quota errors
    }
  }, [runs, runsLoaded]);

  // Sync document dir & lang on language toggle
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const notify = useCallback(
    (message: string, type: ToastItem['type'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3400);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleExportJson = useCallback(() => {
    const snapshot = {
      suite: 'Arabic AI Evaluation Suite',
      disclaimer: 'SYNTHETIC DEMO DATA — heuristic local scoring, no live model calls',
      exportedAt: new Date().toISOString(),
      benchmarks: MODEL_BENCHMARKS,
      datasets: SYNTHETIC_DATASETS.map(({ sampleRows, ...meta }) => ({
        ...meta,
        sampleCount: sampleRows.length,
      })),
      latestDialectAnalysis: dialectResult,
      latestRagAudit: ragResult,
      savedRuns: runs,
    };
    triggerDownload(
      JSON.stringify(snapshot, null, 2),
      'arabic-ai-evaluation-suite.json',
      'application/json;charset=utf-8'
    );
    notify(lang === 'ar' ? 'تم تصدير لقطة المختبر (JSON).' : 'Exported workspace snapshot (JSON).', 'success');
  }, [dialectResult, lang, notify, ragResult, runs]);

  const handleExportCsv = useCallback(() => {
    const rows = MODEL_BENCHMARKS.map((m) => ({
      model: m.name,
      tier: m.tier,
      params: m.params,
      context: m.contextWindow,
      license: m.license,
      latency_ms: m.latencyMs,
      avg_score: m.avgScore,
      mmlu_ar: m.tasks.mmlu_ar,
      dialect_qa: m.tasks.dialect_qa,
      translation: m.tasks.translation,
      summarization: m.tasks.summarization,
      reasoning: m.tasks.reasoning,
      safety: m.tasks.safety,
    }));
    triggerDownload(
      toCsvString(rows),
      'arabic-ai-benchmarks.csv',
      'text/csv;charset=utf-8'
    );
    notify(lang === 'ar' ? 'تم تصدير لوحة الصدارة (CSV).' : 'Exported benchmark leaderboard (CSV).', 'success');
  }, [lang, notify]);

  const handleNavigate = useCallback((module: ModuleId) => {
    setActiveModule(module);
    setMobileNavOpen(false);
  }, []);

  const handleSelectDialectSample = useCallback(
    (dialectId: DialectId) => {
      const sample = DIALECTS[dialectId].sample;
      setDialectText(sample);
      setDialectResult(detectDialect(sample));
      setActiveModule('dialect');
      setMobileNavOpen(false);
      notify(
        lang === 'ar'
          ? `تم تحليل عينة: ${DIALECTS[dialectId].nameAr}`
          : `Analyzed ${DIALECTS[dialectId].nameEn} sample.`,
        'info'
      );
    },
    [lang, notify]
  );

  const handleAnalyzeDialect = useCallback(
    (overrideText?: string) => {
      const target = overrideText !== undefined ? overrideText : dialectText;
      const res = detectDialect(target);
      setDialectResult(res);
      if (target.trim()) {
        notify(
          lang === 'ar'
            ? `اللهجة الأقرب: ${DIALECTS[res.detectedDialect].nameAr} (${res.confidence.toFixed(1)}%)`
            : `Detected: ${DIALECTS[res.detectedDialect].nameEn} (${res.confidence.toFixed(1)}%)`,
          'success'
        );
      }
    },
    [dialectText, lang, notify]
  );

  const handleLoadEvalPreset = useCallback(
    (presetId: string) => {
      const idx = EVAL_PRESETS.findIndex((p) => p.id === presetId);
      if (idx !== -1) {
        setEvalDraft(createDraftFromPreset(idx));
        notify(
          lang === 'ar' ? 'تم تحميل المثال وإعادة التقييم.' : 'Example loaded and auto-scored.',
          'info'
        );
      }
    },
    [lang, notify]
  );

  const handleRecomputeEvalAuto = useCallback(() => {
    const autoA = scoreResponseHeuristically(
      evalDraft.prompt,
      evalDraft.responseA,
      evalDraft.targetDialect
    );
    const autoB = scoreResponseHeuristically(
      evalDraft.prompt,
      evalDraft.responseB,
      evalDraft.targetDialect
    );
    setEvalDraft((prev) => ({
      ...prev,
      autoScoresA: autoA,
      autoScoresB: autoB,
      scoresA: { ...autoA },
      scoresB: { ...autoB },
      manualOverrideA: false,
      manualOverrideB: false,
    }));
    notify(t.evaluator.autoScoredToast, 'success');
  }, [evalDraft.prompt, evalDraft.responseA, evalDraft.responseB, evalDraft.targetDialect, notify, t.evaluator.autoScoredToast]);

  const handleSaveRun = useCallback(
    (run: EvalRun) => {
      setRuns((prev) => [run, ...prev]);
      notify(t.evaluator.savedToast, 'success');
    },
    [notify, t.evaluator.savedToast]
  );

  const handleLoadRun = useCallback(
    (run: EvalRun) => {
      setEvalDraft({
        title: run.title,
        prompt: run.prompt,
        targetDialect: run.targetDialect,
        modelA: run.modelA,
        modelB: run.modelB,
        responseA: run.responseA,
        responseB: run.responseB,
        autoScoresA: { ...run.autoScoresA },
        autoScoresB: { ...run.autoScoresB },
        scoresA: { ...run.scoresA },
        scoresB: { ...run.scoresB },
        manualOverrideA: run.manualOverrideA,
        manualOverrideB: run.manualOverrideB,
      });
      setActiveModule('evaluator');
      setMobileNavOpen(false);
    },
    []
  );

  const handleDeleteRun = useCallback(
    (runId: string) => {
      setRuns((prev) => prev.filter((r) => r.id !== runId));
      notify(t.reports.deletedToast, 'info');
    },
    [notify, t.reports.deletedToast]
  );

  const handleClearHistory = useCallback(() => {
    setRuns([]);
    notify(t.reports.clearedToast, 'warning');
  }, [notify, t.reports.clearedToast]);

  const handleRagCheck = useCallback(() => {
    const res = checkRagGrounding(ragSource, ragAnswer);
    setRagResult(res);
    notify(t.rag.analyzedToast, 'success');
  }, [notify, ragAnswer, ragSource, t.rag.analyzedToast]);

  const handleLoadRagPreset = useCallback(
    (presetId: string) => {
      const preset = RAG_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      setRagSource(preset.source);
      setRagAnswer(preset.answer);
      setRagResult(checkRagGrounding(preset.source, preset.answer));
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-800/80 bg-[#070b12]/90 backdrop-blur-md">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="lg:hidden p-2 -ms-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/70 transition-colors"
              aria-label={mobileNavOpen ? t.closeMenu : t.openMenu}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="flex items-center gap-2.5 text-start min-w-0 group"
            >
              <span
                className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shrink-0 text-[#070b12] font-bold text-xs font-mono"
                aria-hidden="true"
              >
                AR
              </span>
              <span className="text-sm sm:text-base font-semibold tracking-tight text-white truncate whitespace-nowrap">
                {t.appName}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Command Palette trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden md:inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/80 hover:border-slate-500 text-xs text-slate-400 hover:text-slate-200 transition-colors whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t.commandHint}</span>
              <kbd className="font-mono text-[10px] text-slate-500 border border-slate-700 rounded px-1 py-0.5">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline">{t.exportJson}</span>
              <span className="xl:hidden">JSON</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden xl:inline">{t.exportCsv}</span>
              <span className="xl:hidden">CSV</span>
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-violet-600/90 hover:bg-violet-500 transition-colors whitespace-nowrap"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>{t.languageSwitch}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Synthetic Data Banner */}
      <div className="border-b border-amber-500/20 bg-amber-500/[0.06]">
        <div className="px-4 lg:px-6 py-2 flex items-center justify-center gap-2 text-xs text-amber-200/95">
          <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-mono text-[11px] sm:text-xs text-center tracking-wide">
            {t.syntheticBanner}
          </span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex relative">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Evaluation modules"
          className="hidden lg:flex w-64 shrink-0 flex-col border-e border-slate-800/80 bg-[#080d17]/75 p-4"
        >
          <nav className="space-y-1 flex-1">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-start ${
                    active
                      ? 'bg-gradient-to-r from-violet-500/20 to-cyan-500/10 text-white border border-violet-500/35'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-500'}`}
                  />
                  <span className="truncate">{t.nav[id].label}</span>
                  {id === 'reports' && runs.length > 0 && (
                    <span className="ms-auto font-mono tabular-nums text-[11px] text-slate-400">
                      {runs.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 mt-4 border-t border-slate-800/80 space-y-2 text-xs text-slate-500">
            <div className="flex items-center justify-between">
              <span>{t.common.demoNote}</span>
            </div>
            <div className="flex items-center gap-2 sm:hidden pt-1">
              <button
                type="button"
                onClick={handleExportJson}
                className="flex-1 py-1.5 rounded bg-slate-800 text-slate-200 text-center"
              >
                JSON
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="flex-1 py-1.5 rounded bg-slate-800 text-slate-200 text-center"
              >
                CSV
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setMobileNavOpen(false)}
                className="lg:hidden fixed inset-0 z-40 bg-black/65 backdrop-blur-sm"
              />
              <motion.aside
                initial={{ x: lang === 'ar' ? 280 : -280 }}
                animate={{ x: 0 }}
                exit={{ x: lang === 'ar' ? 280 : -280 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden fixed top-0 bottom-0 start-0 z-50 w-72 bg-[#0a101d] border-e border-slate-800 p-4 flex flex-col"
              >
                <div className="flex items-center justify-between pb-4 mb-3 border-b border-slate-800">
                  <span className="font-semibold text-sm text-white">{t.appName}</span>
                  <button
                    type="button"
                    onClick={() => setMobileNavOpen(false)}
                    className="p-1.5 text-slate-400 hover:text-white rounded"
                    aria-label={t.closeMenu}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-1 flex-1">
                  {NAV_ITEMS.map(({ id, icon: Icon }) => {
                    const active = activeModule === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleNavigate(id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-start ${
                          active
                            ? 'bg-violet-500/20 text-white border border-violet-500/35'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                        />
                        <span>{t.nav[id].label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      setPaletteOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800 text-xs text-slate-200"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>{t.commandHint}</span>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
                    >
                      {t.exportJson}
                    </button>
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
                    >
                      {t.exportCsv}
                    </button>
                  </div>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Active Module Content */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeModule === 'overview' && (
                <OverviewModule
                  lang={lang}
                  t={t}
                  runs={runs}
                  onNavigate={handleNavigate}
                  onLoadRun={handleLoadRun}
                />
              )}

              {activeModule === 'dialect' && (
                <DialectDetectorModule
                  lang={lang}
                  t={t}
                  inputText={dialectText}
                  setInputText={setDialectText}
                  result={dialectResult}
                  onAnalyze={handleAnalyzeDialect}
                  onSelectSample={handleSelectDialectSample}
                />
              )}

              {activeModule === 'evaluator' && (
                <LlmEvaluatorModule
                  lang={lang}
                  t={t}
                  draft={evalDraft}
                  onUpdateDraft={setEvalDraft}
                  onLoadPreset={handleLoadEvalPreset}
                  onRecomputeAuto={handleRecomputeEvalAuto}
                  onSaveRun={handleSaveRun}
                />
              )}

              {activeModule === 'benchmarks' && (
                <BenchmarkExplorerModule lang={lang} t={t} />
              )}

              {activeModule === 'rag' && (
                <RagCheckerModule
                  lang={lang}
                  t={t}
                  source={ragSource}
                  answer={ragAnswer}
                  setSource={setRagSource}
                  setAnswer={setRagAnswer}
                  result={ragResult}
                  onCheck={handleRagCheck}
                  onLoadPreset={handleLoadRagPreset}
                />
              )}

              {activeModule === 'datasets' && (
                <DatasetsModule lang={lang} t={t} onNotify={notify} />
              )}

              {activeModule === 'reports' && (
                <ReportsModule
                  lang={lang}
                  t={t}
                  runs={runs}
                  dialectResult={dialectResult}
                  ragResult={ragResult}
                  onLoadRun={handleLoadRun}
                  onDeleteRun={handleDeleteRun}
                  onClearHistory={handleClearHistory}
                  onNavigate={handleNavigate}
                  onNotify={notify}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        t={t}
        onNavigate={handleNavigate}
        onToggleLanguage={toggleLanguage}
        onLoadDialectSample={handleSelectDialectSample}
        onExportJson={handleExportJson}
        onExportCsv={handleExportCsv}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
