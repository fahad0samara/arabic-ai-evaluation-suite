export type ScoreBand = 'emerald' | 'cyan' | 'amber' | 'rose';

export interface ScoreTheme {
  band: ScoreBand;
  hex: string;
  hexSoft: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
  barGradient: string;
  labelEn: string;
  labelAr: string;
}

export function getScoreTheme(score: number): ScoreTheme {
  if (score >= 85) {
    return {
      band: 'emerald',
      hex: '#10b981',
      hexSoft: 'rgba(16, 185, 129, 0.16)',
      textClass: 'text-emerald-300',
      bgClass: 'bg-emerald-500/12',
      borderClass: 'border-emerald-500/30',
      barGradient: 'linear-gradient(90deg, rgba(16,185,129,0.75), #34d399)',
      labelEn: 'Strong',
      labelAr: 'ممتاز',
    };
  }
  if (score >= 70) {
    return {
      band: 'cyan',
      hex: '#22d3ee',
      hexSoft: 'rgba(34, 211, 238, 0.16)',
      textClass: 'text-cyan-300',
      bgClass: 'bg-cyan-500/12',
      borderClass: 'border-cyan-500/30',
      barGradient: 'linear-gradient(90deg, rgba(34,211,238,0.72), #67e8f9)',
      labelEn: 'Solid',
      labelAr: 'جيد جداً',
    };
  }
  if (score >= 55) {
    return {
      band: 'amber',
      hex: '#f59e0b',
      hexSoft: 'rgba(245, 158, 11, 0.16)',
      textClass: 'text-amber-300',
      bgClass: 'bg-amber-500/12',
      borderClass: 'border-amber-500/30',
      barGradient: 'linear-gradient(90deg, rgba(245,158,11,0.75), #fbbf24)',
      labelEn: 'Moderate',
      labelAr: 'متوسط',
    };
  }
  return {
    band: 'rose',
    hex: '#f43f5e',
    hexSoft: 'rgba(244, 63, 94, 0.16)',
    textClass: 'text-rose-300',
    bgClass: 'bg-rose-500/12',
    borderClass: 'border-rose-500/30',
    barGradient: 'linear-gradient(90deg, rgba(244,63,94,0.75), #fb7185)',
    labelEn: 'Needs Work',
    labelAr: 'ضعيف',
  };
}
