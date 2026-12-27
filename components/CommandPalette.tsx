'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  BookOpen,
  CornerDownLeft,
  Database,
  Download,
  FileText,
  Globe2,
  Languages,
  LayoutDashboard,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { DialectId, Language, ModuleId } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { DIALECTS, DIALECT_ORDER } from '@/lib/synthetic-data';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: Translations;
  onNavigate: (module: ModuleId) => void;
  onToggleLanguage: () => void;
  onLoadDialectSample: (dialectId: DialectId) => void;
  onExportJson: () => void;
  onExportCsv: () => void;
}

interface CommandItem {
  id: string;
  group: 'modules' | 'dialects' | 'actions';
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  t,
  onNavigate,
  onToggleLanguage,
  onLoadDialectSample,
  onExportJson,
  onExportCsv,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const moduleIcons: Record<ModuleId, React.ReactNode> = {
      overview: <LayoutDashboard className="w-4 h-4 text-violet-400" />,
      dialect: <Languages className="w-4 h-4 text-cyan-400" />,
      evaluator: <Scale className="w-4 h-4 text-violet-400" />,
      benchmarks: <BarChart3 className="w-4 h-4 text-cyan-400" />,
      rag: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
      datasets: <Database className="w-4 h-4 text-sky-400" />,
      methodology: <BookOpen className="w-4 h-4 text-amber-400" />,
      reports: <FileText className="w-4 h-4 text-violet-400" />,
    };

    const moduleItems: CommandItem[] = (
      ['overview', 'dialect', 'evaluator', 'benchmarks', 'rag', 'datasets', 'methodology', 'reports'] as ModuleId[]
    ).map((id) => ({
      id: `mod-${id}`,
      group: 'modules',
      label: t.nav[id].label,
      sublabel: t.nav[id].desc,
      icon: moduleIcons[id],
      keywords: `${id} ${t.nav[id].label} ${t.nav[id].desc}`,
      run: () => onNavigate(id),
    }));

    const dialectItems: CommandItem[] = DIALECT_ORDER.map((id) => {
      const def = DIALECTS[id];
      return {
        id: `dial-${id}`,
        group: 'dialects',
        label: `${t.palette.loadDialectPrefix} ${lang === 'ar' ? def.nameAr : def.nameEn}`,
        sublabel: lang === 'ar' ? def.regionAr : def.regionEn,
        icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
        keywords: `${id} ${def.nameEn} ${def.nameAr} ${def.regionEn} ${def.regionAr} dialect sample`,
        run: () => onLoadDialectSample(id),
      };
    });

    const actionItems: CommandItem[] = [
      {
        id: 'act-lang',
        group: 'actions',
        label: t.palette.switchLang,
        icon: <Globe2 className="w-4 h-4 text-violet-400" />,
        keywords: 'language rtl ltr arabic english toggle translate لغة',
        run: onToggleLanguage,
      },
      {
        id: 'act-json',
        group: 'actions',
        label: t.palette.exportJsonAction,
        icon: <Download className="w-4 h-4 text-cyan-400" />,
        keywords: 'export download json snapshot تصدير',
        run: onExportJson,
      },
      {
        id: 'act-csv',
        group: 'actions',
        label: t.palette.exportCsvAction,
        icon: <Download className="w-4 h-4 text-emerald-400" />,
        keywords: 'export download csv leaderboard table تصدير',
        run: onExportCsv,
      },
    ];

    return [...moduleItems, ...dialectItems, ...actionItems];
  }, [lang, onExportCsv, onExportJson, onLoadDialectSample, onNavigate, onToggleLanguage, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        (c.sublabel || '').toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setQuery('');
        setActiveIndex(0);
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeActiveIndex]) {
        e.preventDefault();
        filtered[safeActiveIndex].run();
        setQuery('');
        setActiveIndex(0);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, safeActiveIndex]);

  const grouped = useMemo(() => {
    const groups: Array<{ key: CommandItem['group']; title: string; items: Array<{ item: CommandItem; flatIdx: number }> }> = [
      { key: 'modules', title: t.palette.groupModules, items: [] },
      { key: 'dialects', title: t.palette.groupDialects, items: [] },
      { key: 'actions', title: t.palette.groupActions, items: [] },
    ];
    filtered.forEach((item, flatIdx) => {
      const g = groups.find((gr) => gr.key === item.group);
      if (g) g.items.push({ item, flatIdx });
    });
    return groups.filter((g) => g.items.length > 0);
  }, [filtered, t.palette.groupActions, t.palette.groupDialects, t.palette.groupModules]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.commandHint}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl glass-panel-strong rounded-xl shadow-2xl overflow-hidden border border-slate-700/70"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800/90">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.palette.placeholder}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="p-1 text-slate-400 hover:text-white rounded transition-colors"
                aria-label={t.common.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  {t.palette.noMatches}
                </div>
              ) : (
                grouped.map((g) => (
                  <div key={g.key}>
                    <div className="px-2.5 pb-1 text-[11px] font-medium text-slate-500">
                      {g.title}
                    </div>
                    <div className="space-y-0.5">
                      {g.items.map(({ item, flatIdx }) => {
                        const active = flatIdx === safeActiveIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => {
                              item.run();
                              handleClose();
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-start transition-colors ${
                              active
                                ? 'bg-violet-500/20 text-white'
                                : 'text-slate-300 hover:bg-slate-800/70'
                            }`}
                          >
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium truncate">{item.label}</div>
                              {item.sublabel && (
                                <div className="text-xs text-slate-400 truncate">{item.sublabel}</div>
                              )}
                            </div>
                            {active && (
                              <CornerDownLeft className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-slate-800/90 text-[11px] text-slate-500 flex items-center justify-between">
              <span>{t.palette.footerHint}</span>
              <span className="font-mono">Ctrl/⌘ K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
