'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Database,
  Download,
  Eye,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import type { DatasetItem, DialectId, Language } from '@/types/eval';
import type { Translations } from '@/lib/i18n';
import { DIALECTS, DIALECT_ORDER, SYNTHETIC_DATASETS } from '@/lib/synthetic-data';
import { toCsvString, triggerDownload } from '@/lib/heuristics';
import { getScoreTheme } from '@/lib/score-semantics';

interface DatasetsModuleProps {
  lang: Language;
  t: Translations;
  onNotify: (msg: string, type?: 'info' | 'success' | 'warning') => void;
}

export function DatasetsModule({ lang, t, onNotify }: DatasetsModuleProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [search, setSearch] = useState('');
  const [dialectFilter, setDialectFilter] = useState<'all' | 'multi' | DialectId>('all');
  const [licenseFilter, setLicenseFilter] = useState('all');
  const [previewItem, setPreviewItem] = useState<DatasetItem | null>(null);

  const licenses = useMemo(
    () => Array.from(new Set(SYNTHETIC_DATASETS.map((d) => d.license))),
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYNTHETIC_DATASETS.filter((d) => {
      if (dialectFilter !== 'all' && d.dialect !== dialectFilter) return false;
      if (licenseFilter !== 'all' && d.license !== licenseFilter) return false;
      if (
        q &&
        !(
          d.name.toLowerCase().includes(q) ||
          d.nameAr.toLowerCase().includes(q) ||
          d.descriptionEn.toLowerCase().includes(q) ||
          d.descriptionAr.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }, [dialectFilter, licenseFilter, search]);

  const handleDownloadSampleJson = (ds: DatasetItem) => {
    const payload = {
      dataset: ds.id,
      name: ds.name,
      synthetic: true,
      license: ds.license,
      dialect: ds.dialect,
      rows: ds.sampleRows,
    };
    triggerDownload(
      JSON.stringify(payload, null, 2),
      `${ds.id}-sample.json`,
      'application/json;charset=utf-8'
    );
    onNotify(`${ds.name} — JSON sample downloaded.`, 'success');
  };

  const handleDownloadSampleCsv = (ds: DatasetItem) => {
    const csv = toCsvString(ds.sampleRows);
    triggerDownload(csv, `${ds.id}-sample.csv`, 'text/csv;charset=utf-8');
    onNotify(`${ds.name} — CSV sample downloaded.`, 'success');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
          {t.datasets.title}
        </h1>
        <p className="mt-1.5 text-[13px] text-slate-300 max-w-2xl leading-snug">
          {t.datasets.subtitle}
        </p>
      </div>

      {/* Toolbar */}
      <div className="glass-panel rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-500 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full rounded-lg bg-slate-900/90 border border-slate-700/80 ps-9 pe-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400"
          />
        </div>

        <select
          aria-label={t.datasets.filterDialect}
          value={dialectFilter}
          onChange={(e) => setDialectFilter(e.target.value as 'all' | 'multi' | DialectId)}
          className="rounded-lg bg-slate-900 border border-slate-700/80 px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-400"
        >
          <option value="all">{t.datasets.filterDialect}: {t.common.all}</option>
          <option value="multi">Multi-dialect</option>
          {DIALECT_ORDER.map((id) => (
            <option key={id} value={id}>
              {lang === 'ar' ? DIALECTS[id].nameAr : DIALECTS[id].nameEn}
            </option>
          ))}
        </select>

        <select
          aria-label={t.datasets.filterLicense}
          value={licenseFilter}
          onChange={(e) => setLicenseFilter(e.target.value)}
          className="rounded-lg bg-slate-900 border border-slate-700/80 px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-400"
        >
          <option value="all">{t.datasets.filterLicense}: {t.common.all}</option>
          {licenses.map((lic) => (
            <option key={lic} value={lic}>
              {lic}
            </option>
          ))}
        </select>

        <div className="inline-flex rounded-lg bg-slate-900/90 p-1 border border-slate-800 ms-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.datasets.gridView}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md transition-colors ${
              viewMode === 'table' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.datasets.tableView}</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-xl p-12 text-center flex flex-col items-center">
          <Database className="w-8 h-8 text-slate-600 mb-3" />
          <p className="text-sm font-medium text-slate-200">{t.datasets.emptyTitle}</p>
          <p className="mt-1 text-xs text-slate-500 max-w-sm">{t.datasets.emptyDesc}</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setDialectFilter('all');
              setLicenseFilter('all');
            }}
            className="mt-4 px-3.5 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
          >
            {t.datasets.resetFilters}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((ds) => (
            <div key={ds.id} className="glass-panel rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
                  <span>{lang === 'ar' ? ds.dialectLabelAr : ds.dialectLabelEn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{ds.license}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-mono tabular-nums font-medium ${getScoreTheme(ds.qualityScore).textClass}`}>{ds.qualityScore}/100</span>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {lang === 'ar' ? ds.nameAr : ds.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === 'ar' ? ds.descriptionAr : ds.descriptionEn}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800/70">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-400">
                  <span>{ds.rows.toLocaleString()} {t.common.rows}</span>
                  <span>{ds.sizeMB.toFixed(1)} MB</span>
                  <span>{ds.updatedAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(ds)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t.common.preview}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSampleJson(ds)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-cyan-200 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSampleCsv(ds)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-violet-200 hover:text-white bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-[12px] p-4 overflow-auto max-h-[520px]">
          <table className="w-full border-collapse text-start">
            <thead className="sticky top-0 z-10 bg-[#0d1421]/95 backdrop-blur-sm">
              <tr className="border-b border-white/[0.08] text-[11px] font-medium text-slate-300">
                <th className="py-2.5 pe-3 text-start">{t.common.model}</th>
                <th className="py-2.5 px-3 text-start">{t.common.dialect}</th>
                <th className="py-2.5 px-3 text-end">{t.common.rows}</th>
                <th className="py-2.5 px-3 text-end">{t.common.size}</th>
                <th className="py-2.5 px-3 text-start">{t.common.license}</th>
                <th className="py-2.5 px-3 text-end">{t.common.quality}</th>
                <th className="py-2.5 ps-3 text-end">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-xs">
              {filtered.map((ds) => (
                <tr key={ds.id} className="even:bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                  <td className="py-3 pe-3 font-medium text-slate-100 whitespace-nowrap">
                    {lang === 'ar' ? ds.nameAr : ds.name}
                  </td>
                  <td className="py-3 px-3 text-slate-400 whitespace-nowrap">
                    {lang === 'ar' ? ds.dialectLabelAr : ds.dialectLabelEn}
                  </td>
                  <td className="py-3 px-3 text-end font-mono tabular-nums text-slate-300">
                    {ds.rows.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-end font-mono tabular-nums text-slate-400">
                    {ds.sizeMB.toFixed(1)} MB
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-400 whitespace-nowrap">
                    {ds.license}
                  </td>
                  <td className="py-3 px-3 text-end font-mono tabular-nums text-cyan-300 font-semibold">
                    {ds.qualityScore}
                  </td>
                  <td className="py-3 ps-3 text-end whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(ds)}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                      >
                        {t.common.preview}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadSampleJson(ds)}
                        className="px-2 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200"
                      >
                        JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadSampleCsv(ds)}
                        className="px-2 py-1 rounded bg-violet-500/15 hover:bg-violet-500/25 text-violet-200"
                      >
                        CSV
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setPreviewItem(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-panel-strong rounded-xl shadow-2xl border border-slate-700/80 overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {lang === 'ar' ? previewItem.nameAr : previewItem.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {t.datasets.previewSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="p-1 text-slate-400 hover:text-white rounded"
                  aria-label={t.common.close}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 max-h-[60vh] overflow-auto">
                <pre
                  dir="ltr"
                  className="text-xs font-mono leading-relaxed text-slate-200 bg-slate-950/80 border border-slate-800 rounded-lg p-4 overflow-x-auto"
                >
                  {JSON.stringify(previewItem.sampleRows, null, 2)}
                </pre>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-800 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadSampleJson(previewItem)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.datasets.downloadSampleJson}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSampleCsv(previewItem)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.datasets.downloadSampleCsv}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
