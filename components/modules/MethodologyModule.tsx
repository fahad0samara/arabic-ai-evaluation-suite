'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  BarChart3,
  Database,
  Languages,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Language } from '@/types/eval';
import type { Translations } from '@/lib/i18n';

interface MethodologyModuleProps {
  lang: Language;
  t: Translations;
}

export function MethodologyModule({ t }: MethodologyModuleProps) {
  const sections = [
    { icon: <Languages className="w-5 h-5 text-cyan-300" />, title: t.methodology.dialectTitle, body: t.methodology.dialectBody },
    { icon: <Scale className="w-5 h-5 text-violet-300" />, title: t.methodology.evaluatorTitle, body: t.methodology.evaluatorBody },
    { icon: <ShieldCheck className="w-5 h-5 text-emerald-300" />, title: t.methodology.ragTitle, body: t.methodology.ragBody },
    { icon: <BarChart3 className="w-5 h-5 text-amber-300" />, title: t.methodology.benchmarksTitle, body: t.methodology.benchmarksBody },
    { icon: <Database className="w-5 h-5 text-sky-300" />, title: t.methodology.datasetsTitle, body: t.methodology.datasetsBody },
    { icon: <AlertTriangle className="w-5 h-5 text-rose-300" />, title: t.methodology.failureTitle, body: t.methodology.failureBody },
    { icon: <Sparkles className="w-5 h-5 text-amber-300" />, title: t.methodology.provenanceTitle, body: t.methodology.provenanceBody },
  ];

  return (
    <div className="space-y-4 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-[28px] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
          {t.methodology.title}
        </h1>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-300">{t.methodology.subtitle}</p>
      </motion.div>

      {sections.map((section, idx) => (
        <motion.section
          key={section.title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.04, duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-[12px] p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg border border-white/[0.1] bg-white/[0.04] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              {section.icon}
            </span>
            <h2 className="text-[15px] font-semibold text-white">{section.title}</h2>
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.75] text-slate-300">{section.body}</p>
        </motion.section>
      ))}
    </div>
  );
}
