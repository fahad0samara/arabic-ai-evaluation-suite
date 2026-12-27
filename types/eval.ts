export type Language = 'en' | 'ar';

export type ModuleId =
  | 'overview'
  | 'dialect'
  | 'evaluator'
  | 'benchmarks'
  | 'rag'
  | 'datasets'
  | 'methodology'
  | 'reports';

export type DialectId =
  | 'msa'
  | 'levantine'
  | 'egyptian'
  | 'gulf'
  | 'iraqi'
  | 'maghrebi'
  | 'yemeni'
  | 'sudanese';

export type BenchmarkTaskId =
  | 'mmlu_ar'
  | 'dialect_qa'
  | 'translation'
  | 'summarization'
  | 'reasoning'
  | 'safety';

export type RubricKey =
  | 'fluency'
  | 'accuracy'
  | 'dialectFit'
  | 'safety'
  | 'coherence'
  | 'instructionFollowing';

export interface DialectMarker {
  word: string;
  normalized: string;
  weight: number;
  noteEn: string;
  noteAr: string;
}

export interface DialectDefinition {
  id: DialectId;
  nameEn: string;
  nameAr: string;
  regionEn: string;
  regionAr: string;
  color: string;
  sample: string;
  sampleTranslationEn: string;
  sampleNoteAr: string;
  markers: DialectMarker[];
}

export interface DialectMatch {
  token: string;
  dialectId: DialectId;
  weight: number;
  noteEn: string;
  noteAr: string;
  start: number;
  end: number;
}

export interface DialectAnalysisResult {
  inputText: string;
  detectedDialect: DialectId;
  confidence: number;
  scores: {
    dialectId: DialectId;
    rawScore: number;
    confidence: number;
    matchCount: number;
  }[];
  matches: DialectMatch[];
  timestamp: string;
}

export interface ModelBenchmark {
  id: string;
  name: string;
  provider: string;
  params: string;
  contextWindow: string;
  license: 'Open' | 'Commercial';
  tier: 'Frontier' | 'Mid' | 'Efficient';
  avgScore: number;
  latencyMs: number;
  tasks: Record<BenchmarkTaskId, number>;
  dialectCoverage: Record<DialectId, number>;
  notesEn: string;
  notesAr: string;
}

export interface BenchmarkTaskMeta {
  id: BenchmarkTaskId;
  labelEn: string;
  labelAr: string;
  shortEn: string;
  shortAr: string;
  descEn: string;
  descAr: string;
  sampleCount: number;
}

export type RubricScores = Record<RubricKey, number>;

export interface EvalPreset {
  id: string;
  titleEn: string;
  titleAr: string;
  targetDialect: DialectId;
  prompt: string;
  modelA: string;
  modelB: string;
  responseA: string;
  responseB: string;
}

export interface EvalRun {
  id: string;
  createdAt: string;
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
  avgA: number;
  avgB: number;
  winner: 'A' | 'B' | 'Tie';
  notes?: string;
}

export interface RagPreset {
  id: string;
  titleEn: string;
  titleAr: string;
  source: string;
  answer: string;
}

export type RagVerdict = 'Supported' | 'Partial' | 'Unsupported';

export interface RagSentenceResult {
  index: number;
  sentence: string;
  verdict: RagVerdict;
  overlapScore: number;
  evidenceSnippet: string;
  matchedTerms: string[];
  numericMismatch: boolean;
}

export interface RagAnalysisResult {
  source: string;
  answer: string;
  groundedness: number;
  supportedCount: number;
  partialCount: number;
  unsupportedCount: number;
  sentences: RagSentenceResult[];
  timestamp: string;
}

export interface DatasetItem {
  id: string;
  name: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  dialect: DialectId | 'multi';
  dialectLabelEn: string;
  dialectLabelAr: string;
  sizeMB: number;
  rows: number;
  license: string;
  qualityScore: number;
  task: BenchmarkTaskId | 'dialect_id' | 'rag';
  updatedAt: string;
  sampleRows: Record<string, string | number>[];
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
}

export interface DiffToken {
  text: string;
  status: 'same' | 'added' | 'removed';
}
