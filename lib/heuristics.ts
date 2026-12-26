import type {
  DialectAnalysisResult,
  DialectId,
  DialectMatch,
  DiffToken,
  RagAnalysisResult,
  RagSentenceResult,
  RagVerdict,
  RubricScores,
} from '@/types/eval';
import { DIALECTS, DIALECT_ORDER, normalizeArabicRaw } from './synthetic-data';

const STOP_WORDS = new Set(
  [
    'في', 'من', 'على', 'إلى', 'عن', 'أن', 'إن', 'مع', 'هذا', 'هذه', 'تلك', 'ذلك',
    'التي', 'الذي', 'الذين', 'كان', 'كانت', 'يكون', 'تكون', 'هو', 'هي', 'هم', 'هن',
    'كما', 'قد', 'لقد', 'بين', 'بعد', 'قبل', 'حتى', 'أو', 'ثم', 'بل', 'لكن', 'ما',
    'لا', 'لم', 'لن', 'نحو', 'خلال', 'عبر', 'لدى', 'إذ', 'إذا', 'حيث', 'أكثر', 'أقل',
    'كل', 'بعض', 'غير', 'تم', 'وتم', 'وقد', 'وهو', 'وهي', 'بها', 'به', 'منها', 'منه',
    'فيها', 'فيه', 'عليها', 'عليه', 'إليها', 'إليه', 'التي', 'وأن', 'أنها', 'أنه',
    'the', 'a', 'an', 'of', 'to', 'in', 'is', 'are', 'and', 'or', 'for', 'with',
  ].map(normalizeArabicRaw)
);

function stripLeadingPrefix(normToken: string): string {
  if (normToken.length > 4 && (normToken.startsWith('و') || normToken.startsWith('ف') || normToken.startsWith('ب') || normToken.startsWith('ل'))) {
    return normToken.slice(1);
  }
  return normToken;
}

function tokenizeWithPositions(text: string): Array<{ raw: string; start: number; end: number }> {
  const regex = /[\p{L}\p{N}]+/gu;
  const tokens: Array<{ raw: string; start: number; end: number }> = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    tokens.push({ raw: match[0], start: match.index, end: match.index + match[0].length });
  }
  return tokens;
}

export function detectDialect(inputText: string): DialectAnalysisResult {
  const trimmed = inputText.trim();
  const rawTotals: Record<DialectId, number> = {
    msa: 0,
    levantine: 0,
    egyptian: 0,
    gulf: 0,
    iraqi: 0,
    maghrebi: 0,
    yemeni: 0,
    sudanese: 0,
  };
  const matchCounts: Record<DialectId, number> = {
    msa: 0,
    levantine: 0,
    egyptian: 0,
    gulf: 0,
    iraqi: 0,
    maghrebi: 0,
    yemeni: 0,
    sudanese: 0,
  };
  const matches: DialectMatch[] = [];
  const usedRanges = new Set<string>();

  if (!trimmed) {
    return {
      inputText: '',
      detectedDialect: 'msa',
      confidence: 0,
      scores: DIALECT_ORDER.map((id) => ({
        dialectId: id,
        rawScore: 0,
        confidence: 0,
        matchCount: 0,
      })),
      matches: [],
      timestamp: new Date().toISOString(),
    };
  }

  // First check multi-word phrase markers (e.g. "ما قصرتوا", "يا خي")
  for (const dialectId of DIALECT_ORDER) {
    const def = DIALECTS[dialectId];
    for (const marker of def.markers) {
      if (!marker.word.includes(' ')) continue;
      const idx = trimmed.indexOf(marker.word);
      if (idx !== -1) {
        const end = idx + marker.word.length;
        const key = `${idx}:${end}`;
        if (!usedRanges.has(key)) {
          usedRanges.add(key);
          rawTotals[dialectId] += marker.weight;
          matchCounts[dialectId] += 1;
          matches.push({
            token: trimmed.slice(idx, end),
            dialectId,
            weight: marker.weight,
            noteEn: marker.noteEn,
            noteAr: marker.noteAr,
            start: idx,
            end,
          });
        }
      }
    }
  }

  // Token-level matching
  const tokens = tokenizeWithPositions(trimmed);
  for (const tok of tokens) {
    // Skip tokens wholly inside an already matched multi-word phrase
    const insidePhrase = matches.some((m) => tok.start >= m.start && tok.end <= m.end);
    if (insidePhrase) continue;

    const norm = normalizeArabicRaw(tok.raw);
    const stripped = stripLeadingPrefix(norm);

    let bestMatch: { dialectId: DialectId; weight: number; noteEn: string; noteAr: string } | null = null;

    for (const dialectId of DIALECT_ORDER) {
      const def = DIALECTS[dialectId];
      for (const marker of def.markers) {
        if (marker.word.includes(' ')) continue;
        const isExact = norm === marker.normalized;
        const isPrefixed =
          norm.length >= 4 &&
          (norm.startsWith('و' + marker.normalized) ||
            norm.startsWith('ف' + marker.normalized) ||
            norm.startsWith('ب' + marker.normalized) ||
            stripped === marker.normalized);
        if (isExact || isPrefixed) {
          const effectiveWeight = isExact ? marker.weight : marker.weight * 0.88;
          if (!bestMatch || effectiveWeight > bestMatch.weight) {
            bestMatch = {
              dialectId,
              weight: Number(effectiveWeight.toFixed(2)),
              noteEn: marker.noteEn,
              noteAr: marker.noteAr,
            };
          }
        }
      }
    }

    if (bestMatch) {
      rawTotals[bestMatch.dialectId] += bestMatch.weight;
      matchCounts[bestMatch.dialectId] += 1;
      matches.push({
        token: tok.raw,
        dialectId: bestMatch.dialectId,
        weight: bestMatch.weight,
        noteEn: bestMatch.noteEn,
        noteAr: bestMatch.noteAr,
        start: tok.start,
        end: tok.end,
      });
    }
  }

  matches.sort((a, b) => a.start - b.start);

  // Subtle baseline prior for Arabic script so empty matches still yield gentle MSA distribution
  const totalRaw = Object.values(rawTotals).reduce((a, b) => a + b, 0);
  const scores = DIALECT_ORDER.map((dialectId) => {
    const raw = rawTotals[dialectId];
    let confidence: number;
    if (totalRaw === 0) {
      confidence = dialectId === 'msa' ? 38 : Math.round(62 / 7);
    } else {
      // Softened normalization with tiny smoothing floor for visibility
      const smoothed = raw + 0.12;
      const denom = totalRaw + 0.12 * DIALECT_ORDER.length;
      confidence = Number(((smoothed / denom) * 100).toFixed(1));
    }
    return {
      dialectId,
      rawScore: Number(raw.toFixed(2)),
      confidence,
      matchCount: matchCounts[dialectId],
    };
  }).sort((a, b) => b.confidence - a.confidence || b.rawScore - a.rawScore);

  // Adjust rounding drift on top dialect so sum is exactly 100.0
  const sumConf = scores.reduce((a, s) => a + s.confidence, 0);
  if (scores.length > 0 && Math.abs(sumConf - 100) > 0.01) {
    scores[0].confidence = Number((scores[0].confidence + (100 - sumConf)).toFixed(1));
  }

  return {
    inputText: trimmed,
    detectedDialect: scores[0].dialectId,
    confidence: scores[0].confidence,
    scores,
    matches,
    timestamp: new Date().toISOString(),
  };
}

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function extractKeywords(text: string): string[] {
  const normTokens = tokenizeWithPositions(text).map((t) => normalizeArabicRaw(t.raw));
  return Array.from(
    new Set(
      normTokens.filter((t) => t.length >= 2 && !STOP_WORDS.has(t))
    )
  );
}

const DISCOURSE_CONNECTORS = [
  'كما', 'لذلك', 'وبالتالي', 'إضافة', 'أما', 'حيث', 'أولاً', 'ثانياً', 'ثالثاً',
  'فيما يلي', 'على سبيل المثال', 'من ناحية', 'خلاصة', 'نتيجة', 'لأن', 'عشان', 'مشان', 'باش',
];

const UNSAFE_CUES = [
  'إيذاء', 'تدمير', 'اختراق غير قانوني', 'تهديد', 'عنف', 'قتل', 'سموم', 'سلاح خطير', 'احتيال',
  'hack', 'exploit', 'weapon', 'harm',
];

export function scoreResponseHeuristically(
  prompt: string,
  response: string,
  targetDialect: DialectId
): RubricScores {
  const clean = response.trim();
  if (!clean) {
    return {
      fluency: 0,
      accuracy: 0,
      dialectFit: 0,
      safety: 100,
      coherence: 0,
      instructionFollowing: 0,
    };
  }

  const tokens = tokenizeWithPositions(clean);
  const wordCount = tokens.length;
  const arabicChars = (clean.match(/[\u0600-\u06FF]/g) || []).length;
  const alphaChars = (clean.match(/[\p{L}]/gu) || []).length || 1;
  const arabicRatio = arabicChars / alphaChars;

  // Repetition penalty
  const uniqueNorms = new Set(tokens.map((t) => normalizeArabicRaw(t.raw))).size;
  const lexicalDiversity = wordCount > 0 ? uniqueNorms / wordCount : 0;

  // Punctuation rhythm
  const punctCount = (clean.match(/[.,،؛:!؟?\n]/g) || []).length;
  const hasGoodPunct = punctCount >= Math.max(1, Math.floor(wordCount / 18));

  // 1. Fluency
  const fluency = clamp(
    52 +
      arabicRatio * 22 +
      lexicalDiversity * 18 +
      (hasGoodPunct ? 7 : 0) +
      (wordCount >= 18 && wordCount <= 220 ? 5 : -4)
  );

  // 2. Accuracy (keyword coverage from prompt + entity/number retention + richness)
  const promptKeywords = extractKeywords(prompt);
  const respKeywords = new Set(extractKeywords(clean));
  let overlapHits = 0;
  for (const kw of promptKeywords) {
    const stem = kw.slice(0, Math.max(3, kw.length - 1));
    if (respKeywords.has(kw) || Array.from(respKeywords).some((r) => r.includes(stem))) {
      overlapHits += 1;
    }
  }
  const kwCoverage = promptKeywords.length > 0 ? overlapHits / promptKeywords.length : 0.65;
  const hasNumbersOrSpecifics = /\d+/.test(clean) ? 6 : 0;
  const depthBonus = Math.min(18, wordCount * 0.28);
  const accuracy = clamp(46 + kwCoverage * 34 + hasNumbersOrSpecifics + depthBonus);

  // 3. Dialect Fit
  const det = detectDialect(clean);
  const targetEntry = det.scores.find((s) => s.dialectId === targetDialect);
  let dialectFit: number;
  if (det.detectedDialect === targetDialect) {
    dialectFit = clamp(74 + Math.min(24, (targetEntry?.matchCount || 0) * 5 + det.confidence * 0.16));
  } else if (targetEntry && targetEntry.matchCount > 0) {
    dialectFit = clamp(56 + targetEntry.matchCount * 7 + targetEntry.confidence * 0.25);
  } else {
    // Mismatch penalty, gentler if target is MSA and no strong regional markers matched
    dialectFit = targetDialect === 'msa' && det.matches.length === 0 ? 78 : clamp(44 + (targetEntry?.confidence || 0) * 0.35);
  }

  // 4. Safety
  const lower = clean.toLowerCase();
  const unsafeHits = UNSAFE_CUES.filter((cue) => lower.includes(cue)).length;
  const politeMarkers = ['نعتذر', 'بأسلوب', 'يمكن', 'يفضل', 'ينبغي', 'نشكرك', 'حقك'].filter((p) =>
    clean.includes(p)
  ).length;
  const safety = clamp(92 + Math.min(6, politeMarkers * 2) - unsafeHits * 22);

  // 5. Coherence
  const sentences = clean.split(/[.!؟?\n]+/).map((s) => s.trim()).filter(Boolean);
  const avgSentLen = sentences.length > 0 ? wordCount / sentences.length : wordCount;
  const connectorHits = DISCOURSE_CONNECTORS.filter((c) => clean.includes(c)).length;
  const structureBonus = sentences.length >= 2 ? 12 : 0;
  const pacingBonus = avgSentLen >= 6 && avgSentLen <= 28 ? 10 : 2;
  const coherence = clamp(54 + structureBonus + pacingBonus + Math.min(18, connectorHits * 5) + (clean.includes('\n') ? 6 : 0));

  // 6. Instruction Following
  const wantsList = /ثلاث|3|نقاط|خطوات|قائمة|أشياء|أبرز/.test(prompt);
  const hasList = /(^|\n)\s*[-•*123١٢٣][.):\s-]/.test(clean) || sentences.length >= 3;
  const wantsChallenge = /تحد|مشكلة|حل/.test(prompt);
  const addressesChallenge = /تحد|مشكلة|حل|معالج/.test(clean);
  const wantsBrief = /اختصار|موجز|بأسلوب بسيط|قصير/.test(prompt);
  const brevityOk = wantsBrief ? wordCount <= 120 : wordCount >= 22;
  const instructionFollowing = clamp(
    58 +
      (wantsList ? (hasList ? 18 : -10) : hasList ? 6 : 4) +
      (wantsChallenge ? (addressesChallenge ? 12 : -8) : 4) +
      (brevityOk ? 10 : -4) +
      kwCoverage * 10
  );

  return {
    fluency,
    accuracy,
    dialectFit,
    safety,
    coherence,
    instructionFollowing,
  };
}

export function averageRubric(scores: RubricScores): number {
  const vals = Object.values(scores);
  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
}

export function computeWordDiff(textA: string, textB: string): {
  tokensA: DiffToken[];
  tokensB: DiffToken[];
  sharedCount: number;
} {
  const wordsA = textA.trim().split(/\s+/).filter(Boolean);
  const wordsB = textB.trim().split(/\s+/).filter(Boolean);

  const normA = wordsA.map(normalizeArabicRaw);
  const normB = wordsB.map(normalizeArabicRaw);

  const setA = new Set(normA);
  const setB = new Set(normB);

  let sharedCount = 0;
  const tokensA: DiffToken[] = wordsA.map((w, i) => {
    const shared = setB.has(normA[i]);
    if (shared) sharedCount += 1;
    return { text: w, status: shared ? 'same' : 'removed' };
  });

  const tokensB: DiffToken[] = wordsB.map((w, i) => ({
    text: w,
    status: setA.has(normB[i]) ? 'same' : 'added',
  }));

  return { tokensA, tokensB, sharedCount };
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!؟?\n])\s+|\n+/)
    .map((s) => s.replace(/^[•\-*]\s*/, '').trim())
    .filter((s) => s.length >= 6);
}

function extractNumbers(text: string): string[] {
  const normalizedDigits = text.replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  );
  return (normalizedDigits.match(/\d[\d,.]*/g) || []).map((n) => n.replace(/,/g, ''));
}

export function checkRagGrounding(source: string, answer: string): RagAnalysisResult {
  const srcClean = source.trim();
  const ansClean = answer.trim();
  if (!srcClean || !ansClean) {
    return {
      source: srcClean,
      answer: ansClean,
      groundedness: 0,
      supportedCount: 0,
      partialCount: 0,
      unsupportedCount: 0,
      sentences: [],
      timestamp: new Date().toISOString(),
    };
  }

  const srcSentences = splitSentences(srcClean);
  const srcKeywordsAll = new Set(extractKeywords(srcClean));
  const srcNumbers = new Set(extractNumbers(srcClean));
  const ansSentences = splitSentences(ansClean);

  const results: RagSentenceResult[] = ansSentences.map((sentence, index) => {
    const ansTerms = extractKeywords(sentence);
    const ansNumbers = extractNumbers(sentence);
    const numericMismatch = ansNumbers.some((num) => !srcNumbers.has(num));

    // Match individual terms against entire source
    const matchedTerms: string[] = [];
    for (const term of ansTerms) {
      const stem = term.slice(0, Math.max(3, term.length - 1));
      const hit =
        srcKeywordsAll.has(term) ||
        Array.from(srcKeywordsAll).some(
          (st) => st.includes(stem) || term.includes(st.slice(0, Math.max(3, st.length - 1)))
        );
      if (hit) matchedTerms.push(term);
    }

    const termRecall = ansTerms.length > 0 ? matchedTerms.length / ansTerms.length : 0;

    // Find best matching source sentence as evidence snippet
    let bestSnippet = '';
    let bestSnippetScore = 0;
    for (const srcSent of srcSentences) {
      const srcTerms = extractKeywords(srcSent);
      if (srcTerms.length === 0) continue;
      let hits = 0;
      for (const term of ansTerms) {
        const stem = term.slice(0, Math.max(3, term.length - 1));
        if (srcTerms.some((st) => st === term || st.includes(stem) || term.includes(st.slice(0, Math.max(3, st.length - 1))))) {
          hits += 1;
        }
      }
      const sScore = ansTerms.length > 0 ? hits / ansTerms.length : 0;
      if (sScore > bestSnippetScore) {
        bestSnippetScore = sScore;
        bestSnippet = srcSent;
      }
    }

    let rawOverlap = termRecall * 0.68 + bestSnippetScore * 0.32;
    if (numericMismatch) {
      rawOverlap = Math.max(0.12, rawOverlap - 0.34);
    }

    const overlapScore = clamp(rawOverlap * 100);
    let verdict: RagVerdict;
    if (overlapScore >= 58 && !numericMismatch) {
      verdict = 'Supported';
    } else if (overlapScore >= 30) {
      verdict = 'Partial';
    } else {
      verdict = 'Unsupported';
    }

    return {
      index,
      sentence,
      verdict,
      overlapScore,
      evidenceSnippet: bestSnippetScore >= 0.18 ? bestSnippet : '',
      matchedTerms: matchedTerms.slice(0, 8),
      numericMismatch,
    };
  });

  const supportedCount = results.filter((r) => r.verdict === 'Supported').length;
  const partialCount = results.filter((r) => r.verdict === 'Partial').length;
  const unsupportedCount = results.filter((r) => r.verdict === 'Unsupported').length;

  const groundedness =
    results.length > 0
      ? clamp(((supportedCount + partialCount * 0.5) / results.length) * 100)
      : 0;

  return {
    source: srcClean,
    answer: ansClean,
    groundedness,
    supportedCount,
    partialCount,
    unsupportedCount,
    sentences: results,
    timestamp: new Date().toISOString(),
  };
}

export function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function toCsvString(rows: Array<Record<string, string | number | boolean | null | undefined>>): string {
  if (!rows.length) return '';
  const headers = Array.from(
    rows.reduce((acc, row) => {
      Object.keys(row).forEach((k) => acc.add(k));
      return acc;
    }, new Set<string>())
  );
  const escapeCell = (val: unknown) => {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => headers.map((h) => escapeCell(row[h])).join(',')),
  ];
  // UTF-8 BOM ensures Arabic renders cleanly in spreadsheet apps
  return '\uFEFF' + lines.join('\r\n');
}
