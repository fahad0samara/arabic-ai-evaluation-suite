'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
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
import { MethodologyModule } from '@/components/modules/MethodologyModule';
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
  { id: 'methodology', icon: BookOpen },
  { id: 'reports', icon: FileText },
];

const MODULE_IDS: ModuleId[] = [
  'overview',
  'dialect',
  'evaluator',
  'benchmarks',
  'rag',
  'datasets',
  'methodology',
  'reports',
];

function moduleFromHash(): ModuleId | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  return (MODULE_IDS as string[]).includes(raw) ? (raw as ModuleId) : null;
}

const RUBRIC_KEYS = [
  'fluency',
  'accuracy',
  'dialectFit',
  'safety',
  'coherence',
  'instructionFollowing',
] as const;

function isRubricScores(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return RUBRIC_KEYS.every(
    (key) => typeof record[key] === 'number' && Number.isFinite(record[key])
  );
}

function isEvalRun(value: unknown): value is EvalRun {
  if (!value || typeof value !== 'object') return false;
  const run = value as Record<string, unknown>;
  return (
    typeof run.id === 'string' &&
    typeof run.createdAt === 'string' &&
    typeof run.title === 'string' &&
    typeof run.prompt === 'string' &&
    typeof run.modelA === 'string' &&
    typeof run.modelB === 'string' &&
    typeof run.responseA === 'string' &&
    typeof run.responseB === 'string' &&
    typeof run.avgA === 'number' &&
    typeof run.avgB === 'number' &&
    (run.winner === 'A' || run.winner === 'B' || run.winner === 'Tie') &&
    isRubricScores(run.scoresA) &&
    isRubricScores(run.scoresB) &&
    isRubricScores(run.autoScoresA) &&
    isRubricScores(run.autoScoresB)
  );
}

interface ConfirmRequest {
  message: string;
  onConfirm: () => void;
}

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
  const [confirmRequest, setConfirmRequest] = useState<ConfirmRequest | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const confirmCancelRef = useRef<HTMLButtonElement>(null);
  const storageSaveFailedRef = useRef(false);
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

  // Dirty-draft baselines: last loaded/saved content per surface (F7)
  const dialectBaselineRef = useRef(DIALECTS.levantine.sample);
  const evalBaselineRef = useRef(JSON.stringify(createDraftFromPreset(0)));
  const ragBaselineRef = useRef(
    JSON.stringify({ source: RAG_PRESETS[0].source, answer: RAG_PRESETS[0].answer })
  );

  const t = TRANSLATIONS[lang];

  const notify = useCallback(
    (
      message: string,
      type: ToastItem['type'] = 'info',
      options?: { actionLabel?: string; onAction?: () => void; durationMs?: number }
    ) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        ...prev.slice(-3),
        { id, message, type, actionLabel: options?.actionLabel, onAction: options?.onAction },
      ]);
      setTimeout(
        () => {
          setToasts((prev) => prev.filter((item) => item.id !== id));
        },
        options?.durationMs ?? 3400
      );
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const requestConfirm = useCallback((message: string, onConfirm: () => void) => {
    setConfirmRequest({ message, onConfirm });
  }, []);

  const guardOverwrite = useCallback(
    (dirty: boolean, message: string, action: () => void) => {
      if (dirty) requestConfirm(message, action);
      else action();
    },
    [requestConfirm]
  );


  // Hydrate runs from localStorage with schema validation (F10)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY_RUNS);
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (!Array.isArray(parsed)) {
            notify(TRANSLATIONS.en.guards.storageInvalid, 'warning');
          } else {
            const valid = parsed.filter(isEvalRun);
            if (valid.length !== parsed.length) {
              notify(TRANSLATIONS.en.guards.storageInvalid, 'warning');
            }
            setRuns(valid);
          }
        }
      } catch {
        notify(TRANSLATIONS.en.guards.storageLoadFailed, 'warning');
      } finally {
        setRunsLoaded(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [notify]);

  // Persist runs to localStorage; surface failures instead of swallowing (F10)
  useEffect(() => {
    if (!runsLoaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_RUNS, JSON.stringify(runs));
      storageSaveFailedRef.current = false;
    } catch {
      if (!storageSaveFailedRef.current) {
        storageSaveFailedRef.current = true;
        notify(t.guards.storageSaveFailed, 'warning', { durationMs: 8000 });
      }
    }
  }, [runs, runsLoaded, notify, t.guards.storageSaveFailed]);

  // Sync document dir & lang on language toggle
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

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

  // Hash routing: deep links, restore on load, back/forward (F5)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const initial = moduleFromHash();
      if (initial) setActiveModule(initial);
    }, 0);
    const onHashChange = () => {
      const next = moduleFromHash();
      if (next) {
        setActiveModule(next);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  // Mobile drawer: Esc, focus trap, focus return (F19)
  useEffect(() => {
    if (!mobileNavOpen) return;
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    const focusables = () =>
      drawer
        ? Array.from(
            drawer.querySelectorAll<HTMLElement>(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => !el.hasAttribute('disabled'))
        : [];
    focusables()[0]?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileNavOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      menuButton?.focus();
    };
  }, [mobileNavOpen]);

  // Confirm dialog: initial focus on the safe choice, Esc cancels
  useEffect(() => {
    if (!confirmRequest) return;
    confirmCancelRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setConfirmRequest(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [confirmRequest]);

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
      avg_score_illustrative: Math.round(m.avgScore),
      mmlu_ar: m.tasks.mmlu_ar,
      dialect_qa: m.tasks.dialect_qa,
      translation: m.tasks.translation,
      summarization: m.tasks.summarization,
      reasoning: m.tasks.reasoning,
      tone_check_illustrative: m.tasks.safety,
    }));
    triggerDownload(
      toCsvString(rows),
      'arabic-ai-benchmarks.csv',
      'text/csv;charset=utf-8'
    );
    notify(lang === 'ar' ? 'تم تصدير لوحة الصدارة (CSV).' : 'Exported benchmark leaderboard (CSV).', 'success');
  }, [lang, notify]);

  const handleNavigate = useCallback(
    (module: ModuleId) => {
      setMobileNavOpen(false);
      if (module === activeModule) return;
      // Hash push gives deep links plus working back/forward (F5)
      window.location.hash = `/${module}`;
      setActiveModule(module);
    },
    [activeModule]
  );

  const handleSelectDialectSample = useCallback(
    (dialectId: DialectId) => {
      const sample = DIALECTS[dialectId].sample;
      const apply = () => {
        dialectBaselineRef.current = sample;
        setDialectText(sample);
        setDialectResult(detectDialect(sample));
        window.location.hash = '/dialect';
        setActiveModule('dialect');
        setMobileNavOpen(false);
        notify(
          lang === 'ar'
            ? `تم تحليل عينة: ${DIALECTS[dialectId].nameAr}`
            : `Analyzed ${DIALECTS[dialectId].nameEn} sample.`,
          'info'
        );
      };
      const dirty = dialectText !== dialectBaselineRef.current && dialectText.trim() !== '';
      guardOverwrite(dirty && dialectText !== sample, t.guards.overwriteSample, apply);
    },
    [dialectText, guardOverwrite, lang, notify, t.guards.overwriteSample]
  );

  const handleAnalyzeDialect = useCallback(
    (overrideText?: string) => {
      const target = overrideText !== undefined ? overrideText : dialectText;
      const res = detectDialect(target);
      setDialectResult(res);
      if (target.trim()) {
        notify(
          lang === 'ar'
            ? `اللهجة الأقرب: ${DIALECTS[res.detectedDialect].nameAr} (حصة الكلمات الدالة ${Math.round(res.confidence)}%)`
            : `Closest variety: ${DIALECTS[res.detectedDialect].nameEn} (marker share ${Math.round(res.confidence)}%)`,
          'success'
        );
      }
    },
    [dialectText, lang, notify]
  );

  const handleLoadEvalPreset = useCallback(
    (presetId: string) => {
      const idx = EVAL_PRESETS.findIndex((p) => p.id === presetId);
      if (idx === -1) return;
      const apply = () => {
        const draft = createDraftFromPreset(idx);
        evalBaselineRef.current = JSON.stringify(draft);
        setEvalDraft(draft);
        notify(
          lang === 'ar' ? 'تم تحميل المثال وإعادة التقييم.' : 'Example loaded and auto-scored.',
          'info'
        );
      };
      const dirty = JSON.stringify(evalDraft) !== evalBaselineRef.current;
      guardOverwrite(dirty, t.guards.overwriteDraft, apply);
    },
    [evalDraft, guardOverwrite, lang, notify, t.guards.overwriteDraft]
  );

  const handleRecomputeEvalAuto = useCallback(() => {
    const apply = () => {
    const wasDirty = JSON.stringify(evalDraft) !== evalBaselineRef.current;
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
    const nextDraft: EvaluatorDraft = {
      ...evalDraft,
      autoScoresA: autoA,
      autoScoresB: autoB,
      scoresA: { ...autoA },
      scoresB: { ...autoB },
      manualOverrideA: false,
      manualOverrideB: false,
    };
    if (!wasDirty) evalBaselineRef.current = JSON.stringify(nextDraft);
    setEvalDraft(nextDraft);
    notify(t.evaluator.autoScoredToast, 'success');
    };
    guardOverwrite(
      evalDraft.manualOverrideA || evalDraft.manualOverrideB,
      t.guards.recomputeManual,
      apply
    );
  }, [evalDraft, guardOverwrite, notify, t.evaluator.autoScoredToast, t.guards.recomputeManual]);

  const handleSaveRun = useCallback(
    (run: EvalRun) => {
      evalBaselineRef.current = JSON.stringify(evalDraft);
      setRuns((prev) => [run, ...prev]);
      notify(t.evaluator.savedToast, 'success');
    },
    [evalDraft, notify, t.evaluator.savedToast]
  );

  const handleLoadRun = useCallback(
    (run: EvalRun) => {
      const apply = () => {
      const draft: EvaluatorDraft = {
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
      };
      evalBaselineRef.current = JSON.stringify(draft);
      setEvalDraft(draft);
      window.location.hash = '/evaluator';
      setActiveModule('evaluator');
      setMobileNavOpen(false);
      };
      const dirty = JSON.stringify(evalDraft) !== evalBaselineRef.current;
      guardOverwrite(dirty, t.guards.overwriteRun, apply);
    },
    [evalDraft, guardOverwrite, t.guards.overwriteRun]
  );

  const handleDeleteRun = useCallback(
    (runId: string) => {
      const index = runs.findIndex((r) => r.id === runId);
      if (index === -1) return;
      const removed = runs[index];
      setRuns((prev) => prev.filter((r) => r.id !== runId));
      notify(t.guards.deletedUndo, 'info', {
        actionLabel: t.guards.undo,
        durationMs: 8000,
        onAction: () =>
          setRuns((prev) => {
            if (prev.some((r) => r.id === removed.id)) return prev;
            const next = [...prev];
            next.splice(Math.min(index, next.length), 0, removed);
            return next;
          }),
      });
    },
    [notify, runs, t.guards.deletedUndo, t.guards.undo]
  );

  const handleClearHistory = useCallback(() => {
    if (runs.length === 0) return;
    requestConfirm(t.guards.clearConfirm, () => {
      const previous = runs;
      setRuns([]);
      notify(t.guards.clearedUndo, 'warning', {
        actionLabel: t.guards.undo,
        durationMs: 8000,
        onAction: () => setRuns(previous),
      });
    });
  }, [notify, requestConfirm, runs, t.guards.clearConfirm, t.guards.clearedUndo, t.guards.undo]);

  const handleRagCheck = useCallback(() => {
    const res = checkRagGrounding(ragSource, ragAnswer);
    setRagResult(res);
    notify(t.rag.analyzedToast, 'success');
  }, [notify, ragAnswer, ragSource, t.rag.analyzedToast]);

  const handleLoadRagPreset = useCallback(
    (presetId: string) => {
      const preset = RAG_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      const apply = () => {
        ragBaselineRef.current = JSON.stringify({
          source: preset.source,
          answer: preset.answer,
        });
        setRagSource(preset.source);
        setRagAnswer(preset.answer);
        setRagResult(checkRagGrounding(preset.source, preset.answer));
      };
      const dirty =
        JSON.stringify({ source: ragSource, answer: ragAnswer }) !== ragBaselineRef.current;
      guardOverwrite(dirty, t.guards.overwriteRag, apply);
    },
    [guardOverwrite, ragAnswer, ragSource, t.guards.overwriteRag]
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col overflow-x-clip">
      {/* Compact Single-Row Top Bar */}
      <header className="sticky top-0 z-30 h-12 border-b border-white/[0.08] bg-[#070b12]/90 backdrop-blur-md">
        <div className="h-full px-3 sm:px-4 lg:px-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="lg:hidden p-1.5 -ms-1.5 text-slate-300 hover:text-white rounded-md hover:bg-white/[0.06] transition-colors shrink-0"
              aria-label={mobileNavOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="flex items-center gap-2 text-start min-w-0 group"
            >
              <span
                className="w-6 h-6 rounded-[6px] bg-gradient-to-br from-violet-500/90 to-cyan-400/90 flex items-center justify-center shrink-0 text-[#070b12] font-bold text-[10px] font-mono"
                aria-hidden="true"
              >
                AR
              </span>
              <span className="text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] text-white truncate whitespace-nowrap">
                {t.appName}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Command Palette trigger (ghost) */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.06] text-[12px] text-slate-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>{t.commandHint}</span>
              <kbd className="font-mono text-[10px] text-slate-400 border border-white/[0.12] rounded px-1">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium text-slate-200 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.1] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden xl:inline">{t.exportJson}</span>
              <span className="xl:hidden">JSON</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium text-slate-200 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.1] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-violet-300" />
              <span className="hidden xl:inline">{t.exportCsv}</span>
              <span className="xl:hidden">CSV</span>
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium text-white bg-violet-600/85 hover:bg-violet-500 border border-violet-400/25 transition-colors whitespace-nowrap"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>{t.languageSwitch}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact Synthetic Data Banner */}
      <div className="border-b border-amber-500/20 bg-amber-500/[0.06]">
        <div className="px-3 sm:px-4 lg:px-5 py-1.5 flex items-center justify-center gap-1.5 text-[11px] text-amber-200/95">
          <AlertCircle className="w-3 h-3 text-amber-400 shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] text-center tracking-wide whitespace-normal break-words leading-snug">
            {t.syntheticBanner}
          </span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex relative min-w-0">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Evaluation modules"
          className="hidden lg:flex w-56 shrink-0 flex-col border-e border-white/[0.07] bg-[#080d17]/80 p-3"
        >
          <nav className="space-y-0.5 flex-1">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors text-start ${
                    active
                      ? 'bg-violet-500/16 text-white border border-violet-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-400'}`}
                  />
                  <span className="truncate">{t.nav[id].label}</span>
                  {id === 'reports' && runs.length > 0 && (
                    <span className="ms-auto tabular-nums text-[11px] text-slate-300 bg-white/[0.06] px-1.5 py-0.5 rounded">
                      {runs.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 mt-3 border-t border-white/[0.07] text-[11px] text-slate-400 px-1">
            {t.common.demoNote}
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
                ref={drawerRef}
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label={t.appName}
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
        <main className="flex-1 min-w-0 px-3 sm:px-5 lg:px-6 py-3.5 max-w-[1440px]">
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

              {activeModule === 'methodology' && (
                <MethodologyModule lang={lang} t={t} />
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

      {confirmRequest && (
        <div
          className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmRequest(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            aria-describedby="confirm-dialog-message"
            className="glass-panel-strong rounded-[12px] p-5 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="confirm-dialog-title" className="text-[15px] font-semibold text-white">
              {t.guards.confirmTitle}
            </h2>
            <p id="confirm-dialog-message" className="mt-2 text-[13px] leading-relaxed text-slate-300">
              {confirmRequest.message}
            </p>
            <div className="mt-4 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
              <button
                ref={confirmCancelRef}
                type="button"
                onClick={() => setConfirmRequest(null)}
                className="px-3.5 py-2 text-xs font-medium text-slate-100 hover:text-white bg-transparent hover:bg-white/[0.06] border border-white/[0.14] rounded-lg transition-colors"
              >
                {t.guards.keepCurrent}
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmRequest.onConfirm;
                  setConfirmRequest(null);
                  action();
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-rose-600/90 hover:bg-rose-500 border border-rose-400/25 rounded-lg transition-colors"
              >
                {t.guards.confirmAction}
              </button>
            </div>
          </div>
        </div>
      )}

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
    </MotionConfig>
  );
}
