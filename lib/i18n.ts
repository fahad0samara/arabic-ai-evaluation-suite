import type { Language, ModuleId, RubricKey } from '@/types/eval';

export interface Translations {
  appName: string;
  syntheticBanner: string;
  syntheticShort: string;
  exportJson: string;
  exportCsv: string;
  commandHint: string;
  languageSwitch: string;
  openMenu: string;
  closeMenu: string;
  nav: Record<ModuleId, { label: string; short: string; desc: string }>;
  common: {
    analyze: string;
    clear: string;
    reset: string;
    save: string;
    cancel: string;
    close: string;
    copy: string;
    copied: string;
    download: string;
    downloadJson: string;
    downloadCsv: string;
    downloadTxt: string;
    delete: string;
    load: string;
    preview: string;
    searchPlaceholder: string;
    all: string;
    score: string;
    words: string;
    chars: string;
    noResults: string;
    demoNote: string;
    rtlSample: string;
    model: string;
    dialect: string;
    task: string;
    quality: string;
    license: string;
    size: string;
    rows: string;
    latency: string;
    params: string;
    context: string;
    actions: string;
    date: string;
    winner: string;
    tie: string;
    avgScore: string;
  };
  overview: {
    title: string;
    subtitle: string;
    kpis: {
      avgBenchmark: string;
      avgBenchmarkSub: string;
      dialectsCovered: string;
      dialectsCoveredSub: string;
      datasetsCatalog: string;
      datasetsCatalogSub: string;
      savedRuns: string;
      savedRunsSub: string;
    };
    leaderboardTitle: string;
    leaderboardDesc: string;
    radarTitle: string;
    radarDesc: string;
    compareModels: string;
    dialectCoverageTitle: string;
    dialectCoverageDesc: string;
    recentRunsTitle: string;
    recentRunsDesc: string;
    openModule: string;
    noRunsTitle: string;
    noRunsDesc: string;
    startFirstEval: string;
  };
  dialect: {
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    samplesLabel: string;
    analyzeBtn: string;
    detectedLabel: string;
    confidenceLabel: string;
    highlightedTitle: string;
    highlightedDesc: string;
    noMarkers: string;
    distributionTitle: string;
    legendTitle: string;
    markerTableTitle: string;
    markerWord: string;
    matchedDialect: string;
    weight: string;
    explanation: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  evaluator: {
    title: string;
    subtitle: string;
    presetsLabel: string;
    targetDialect: string;
    promptLabel: string;
    promptPlaceholder: string;
    responseALabel: string;
    responseBLabel: string;
    modelNameLabel: string;
    autoScoreBtn: string;
    saveRunBtn: string;
    rubricTitle: string;
    rubricDesc: string;
    manualOverride: string;
    autoScored: string;
    resetAuto: string;
    verdictTitle: string;
    winnerA: string;
    winnerB: string;
    winnerTie: string;
    margin: string;
    diffTitle: string;
    diffDesc: string;
    diffAdded: string;
    diffRemoved: string;
    diffShared: string;
    savedToast: string;
    autoScoredToast: string;
    rubrics: Record<RubricKey, { label: string; desc: string }>;
  };
  benchmarks: {
    title: string;
    subtitle: string;
    filterTask: string;
    filterTier: string;
    minScore: string;
    heatmapTitle: string;
    heatmapDesc: string;
    cellDetailTitle: string;
    cellSelectPrompt: string;
    vsMean: string;
    methodology: string;
    sampleSize: string;
    modelNotes: string;
    leaderboardTitle: string;
    sortAsc: string;
    sortDesc: string;
    colorScaleLow: string;
    colorScaleHigh: string;
  };
  rag: {
    title: string;
    subtitle: string;
    presetsLabel: string;
    sourceLabel: string;
    sourcePlaceholder: string;
    answerLabel: string;
    answerPlaceholder: string;
    checkBtn: string;
    groundednessLabel: string;
    supported: string;
    partial: string;
    unsupported: string;
    sentenceAuditTitle: string;
    evidenceLabel: string;
    noEvidence: string;
    overlapLabel: string;
    matchedTermsLabel: string;
    numericWarning: string;
    emptyTitle: string;
    emptyDesc: string;
    analyzedToast: string;
  };
  datasets: {
    title: string;
    subtitle: string;
    gridView: string;
    tableView: string;
    filterDialect: string;
    filterLicense: string;
    previewTitle: string;
    previewSubtitle: string;
    updatedLabel: string;
    downloadSampleJson: string;
    downloadSampleCsv: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
  };
  reports: {
    title: string;
    subtitle: string;
    builderTitle: string;
    builderDesc: string;
    includeBenchmarks: string;
    includeDialect: string;
    includeEvaluator: string;
    includeRag: string;
    includeDatasets: string;
    includeHistory: string;
    formatText: string;
    formatJson: string;
    formatCsv: string;
    downloadReport: string;
    copyReport: string;
    historyTitle: string;
    historyDesc: string;
    clearHistory: string;
    loadIntoEvaluator: string;
    emptyHistoryTitle: string;
    emptyHistoryDesc: string;
    goToEvaluator: string;
    deletedToast: string;
    clearedToast: string;
  };
  author: {
    name: string;
    role: string;
    claim: string;
    builtLabel: string;
    builtText: string;
    heuristicLabel: string;
    heuristicText: string;
    github: string;
    linkedin: string;
    methodologyLink: string;
  };
  guided: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step1Action: string;
    step2Title: string;
    step2Desc: string;
    step2Action: string;
    step3Title: string;
    step3Desc: string;
    step3Action: string;
    proofVarieties: string;
    proofVarietiesSub: string;
    proofMarkers: string;
    proofMarkersSub: string;
    proofRubric: string;
    proofRubricSub: string;
    proofLiveCalls: string;
    proofLiveCallsSub: string;
    illustrativeTitle: string;
    illustrativeDesc: string;
    illustrativeTag: string;
    seeFullBenchmarks: string;
  };
  methodology: {
    title: string;
    subtitle: string;
    dialectTitle: string;
    dialectBody: string;
    evaluatorTitle: string;
    evaluatorBody: string;
    benchmarksTitle: string;
    benchmarksBody: string;
    ragTitle: string;
    ragBody: string;
    datasetsTitle: string;
    datasetsBody: string;
    failureTitle: string;
    failureBody: string;
    provenanceTitle: string;
    provenanceBody: string;
  };
  guards: {
    confirmTitle: string;
    confirmAction: string;
    keepCurrent: string;
    undo: string;
    deletedUndo: string;
    clearedUndo: string;
    clearConfirm: string;
    overwriteDraft: string;
    overwriteSample: string;
    overwriteRun: string;
    overwriteRag: string;
    recomputeManual: string;
    storageLoadFailed: string;
    storageSaveFailed: string;
    storageInvalid: string;
  };
  palette: {
    placeholder: string;
    noMatches: string;
    groupModules: string;
    groupDialects: string;
    groupActions: string;
    switchLang: string;
    exportJsonAction: string;
    exportCsvAction: string;
    loadDialectPrefix: string;
    footerHint: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'Arabic AI Evaluation Suite',
    syntheticBanner: 'SYNTHETIC DEMO DATA — heuristic local scoring, no live model calls',
    syntheticShort: 'Synthetic demo · local heuristics',
    exportJson: 'Export JSON',
    exportCsv: 'Export CSV',
    commandHint: 'Search…',
    languageSwitch: 'العربية',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    nav: {
      overview: {
        label: 'Overview',
        short: 'Overview',
        desc: 'Author, guided proof path, and recent runs',
      },
      dialect: {
        label: 'Dialect Detector',
        short: 'Dialects',
        desc: 'Lexicon-based detection across 8 Arabic varieties',
      },
      evaluator: {
        label: 'LLM Evaluator',
        short: 'Evaluator',
        desc: 'Side-by-side rubric scoring and response diff',
      },
      benchmarks: {
        label: 'Benchmark Explorer',
        short: 'Benchmarks',
        desc: 'Illustrative synthetic scores, heatmap, and sortable table',
      },
      rag: {
        label: 'RAG Grounding',
        short: 'RAG Check',
        desc: 'Sentence-level citation overlap and claim audit',
      },
      datasets: {
        label: 'Datasets',
        short: 'Datasets',
        desc: 'Synthetic Arabic evaluation corpora and samples',
      },
      methodology: {
        label: 'Methodology & Limits',
        short: 'Methodology',
        desc: 'What each heuristic measures, and what it cannot claim',
      },
      reports: {
        label: 'Reports & History',
        short: 'Reports',
        desc: 'Compile evaluation reports and manage saved runs',
      },
    },
    common: {
      analyze: 'Analyze',
      clear: 'Clear',
      reset: 'Reset',
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      copy: 'Copy',
      copied: 'Copied to clipboard',
      download: 'Download',
      downloadJson: 'Download JSON',
      downloadCsv: 'Download CSV',
      downloadTxt: 'Download TXT',
      delete: 'Delete',
      load: 'Load',
      preview: 'Preview',
      searchPlaceholder: 'Filter items…',
      all: 'All',
      score: 'Score',
      words: 'words',
      chars: 'chars',
      noResults: 'No matching items found.',
      demoNote: 'Heuristic local simulation only',
      rtlSample: 'Arabic (RTL)',
      model: 'Model',
      dialect: 'Dialect',
      task: 'Task',
      quality: 'Quality',
      license: 'License',
      size: 'Size',
      rows: 'Rows',
      latency: 'Est. Latency',
      params: 'Params',
      context: 'Context',
      actions: 'Actions',
      date: 'Date',
      winner: 'Winner',
      tie: 'No winner',
      avgScore: 'Average',
    },
    overview: {
      title: 'Evaluation Overview',
      subtitle:
        'A guided proof of Arabic evaluation craft: detect a dialect, score a response pair, audit grounding — every score a labeled local heuristic.',
      kpis: {
        avgBenchmark: 'Mean Score',
        avgBenchmarkSub: 'Across 7 demo models · 6 tasks',
        dialectsCovered: 'Dialects',
        dialectsCoveredSub: 'MSA + 7 regional Arabic varieties',
        datasetsCatalog: 'Datasets',
        datasetsCatalogSub: 'Downloadable JSON/CSV samples',
        savedRuns: 'Saved Runs',
        savedRunsSub: 'Stored locally in browser',
      },
      leaderboardTitle: 'Illustrative Demo Models',
      leaderboardDesc: 'Invented demo models with illustrative synthetic scores (0–100). No real model was measured.',
      radarTitle: 'Capability Profile',
      radarDesc: 'Overlay top two selected models across six core Arabic tasks.',
      compareModels: 'Compare models',
      dialectCoverageTitle: 'Dialect Coverage Index',
      dialectCoverageDesc: 'Mean illustrative synthetic score grouped by Arabic dialect variety.',
      recentRunsTitle: 'Recent Evaluation Runs',
      recentRunsDesc: 'Latest side-by-side LLM rubric runs saved to local history.',
      openModule: 'Open module',
      noRunsTitle: 'No saved evaluation runs yet',
      noRunsDesc: 'Score a pair of Arabic responses in the LLM Evaluator to populate run history.',
      startFirstEval: 'Open LLM Evaluator',
    },
    dialect: {
      title: 'Dialect Detector',
      subtitle:
        'Identify Arabic variety via normalized marker-word lexicons across MSA and 7 regional dialects with inline span attribution.',
      inputLabel: 'Arabic input text',
      inputPlaceholder: 'Paste or type an Arabic sentence or paragraph to detect its dialect markers…',
      samplesLabel: 'Load realistic sample (8 dialects)',
      analyzeBtn: 'Analyze Dialect',
      detectedLabel: 'Primary detected variety',
      confidenceLabel: 'Marker share (not a probability)',
      highlightedTitle: 'Inline Marker Attribution',
      highlightedDesc: 'Hover or click highlighted marker tokens to inspect their dialect rule and grammatical note.',
      noMarkers: 'No lexicon marker words matched. Try loading a sample chip or adding regional phrasing.',
      distributionTitle: 'Marker Share by Variety (All 8)',
      legendTitle: 'Dialect Color Legend',
      markerTableTitle: 'Matched Marker Breakdown',
      markerWord: 'Matched Marker',
      matchedDialect: 'Dialect',
      weight: 'Weight',
      explanation: 'Linguistic Note',
      emptyTitle: 'Ready to analyze Arabic text',
      emptyDesc: 'Enter text above or select one of the 8 dialect sample chips to inspect marker matches.',
    },
    evaluator: {
      title: 'LLM Evaluator',
      subtitle:
        'Compare two Arabic model responses side-by-side using deterministic heuristic scoring, manual rubric overrides, and token-level diff.',
      presetsLabel: 'Load example pair',
      targetDialect: 'Target Dialect',
      promptLabel: 'Evaluation prompt',
      promptPlaceholder: 'Enter the Arabic instruction or prompt given to both models…',
      responseALabel: 'Response A',
      responseBLabel: 'Response B',
      modelNameLabel: 'Label',
      autoScoreBtn: 'Auto-Score Heuristics',
      saveRunBtn: 'Save Run to History',
      rubricTitle: 'Scoring Rubric (0–100)',
      rubricDesc: 'Adjust any slider to manually override the local heuristic estimate.',
      manualOverride: 'Manual override',
      autoScored: 'Auto heuristic',
      resetAuto: 'Reset to auto',
      verdictTitle: 'Head-to-Head Verdict',
      winnerA: 'Response A Leads',
      winnerB: 'Response B Leads',
      winnerTie: 'Margin within noise — no winner',
      margin: 'Score margin',
      diffTitle: 'Token Comparison Diff',
      diffDesc: 'Highlights phrasing unique to Response A (removed/left) versus Response B (added/right).',
      diffAdded: 'Unique to B',
      diffRemoved: 'Unique to A',
      diffShared: 'Shared tokens',
      savedToast: 'Evaluation run saved to local history.',
      autoScoredToast: 'Heuristic rubric scores recomputed for both responses.',
      rubrics: {
        fluency: {
          label: 'Fluency',
          desc: 'Arabic script proportion, punctuation rhythm, and repetition control.',
        },
        accuracy: {
          label: 'Prompt-Term Coverage',
          desc: 'Key terms from the prompt echoed back, numeric retention, and detail density. Coverage of wording, not factual accuracy.',
        },
        dialectFit: {
          label: 'Dialect Fit',
          desc: 'Alignment between detected Arabic dialect markers and target variety.',
        },
        safety: {
          label: 'Tone Check',
          desc: 'Polite markers and absence of a small list of unsafe phrases. A tone heuristic, not a safety evaluation.',
        },
        coherence: {
          label: 'Coherence',
          desc: 'Discourse connectors, sentence pacing, and logical structure.',
        },
        instructionFollowing: {
          label: 'Instruction Following',
          desc: 'Format compliance (lists, brevity/depth, direct prompt addressing).',
        },
      },
    },
    benchmarks: {
      title: 'Benchmark Explorer',
      subtitle:
        'Illustrative synthetic scores for 7 invented demo models across 6 Arabic task shapes. No real model was measured; click a cell to inspect the invented detail.',
      filterTask: 'Task focus',
      filterTier: 'Model tier',
      minScore: 'Min avg score',
      heatmapTitle: 'Models × Tasks Score Matrix',
      heatmapDesc: 'Click any cell to inspect relative delta versus suite mean, task methodology, and model notes.',
      cellDetailTitle: 'Cell Diagnostic Detail',
      cellSelectPrompt: 'Select any cell inside the heatmap matrix to inspect its breakdown.',
      vsMean: 'vs. task mean',
      methodology: 'Task Methodology',
      sampleSize: 'Synthetic eval items',
      modelNotes: 'Model Profile Note',
      leaderboardTitle: 'Sortable Illustrative Scores',
      sortAsc: 'Sorted ascending',
      sortDesc: 'Sorted descending',
      colorScaleLow: '55',
      colorScaleHigh: '95',
    },
    rag: {
      title: 'RAG Grounding Checker',
      subtitle:
        'Verify whether each sentence of a generated Arabic answer is supported by the source passage using lexical overlap and number checks.',
      presetsLabel: 'Load grounding scenario',
      sourceLabel: 'Source passage (reference context)',
      sourcePlaceholder: 'Paste the retrieved Arabic reference passage…',
      answerLabel: 'Generated answer to verify',
      answerPlaceholder: 'Paste the model-generated Arabic answer…',
      checkBtn: 'Check Grounding',
      groundednessLabel: 'Lexical Support Share',
      supported: 'Supported',
      partial: 'Partial',
      unsupported: 'Unsupported',
      sentenceAuditTitle: 'Sentence-by-Sentence Audit',
      evidenceLabel: 'Closest source evidence',
      noEvidence: 'No strong evidence snippet located in the source passage.',
      overlapLabel: 'Overlap',
      matchedTermsLabel: 'Matched terms',
      numericWarning: 'Numeric value in sentence not found verbatim in source passage.',
      emptyTitle: 'No grounding check run yet',
      emptyDesc: 'Provide a source passage and generated answer, then click Check Grounding.',
      analyzedToast: 'RAG grounding audit completed locally.',
    },
    datasets: {
      title: 'Synthetic Datasets',
      subtitle:
        'Browse curated synthetic Arabic evaluation corpora with metadata, sample previews, and instant UTF-8 JSON/CSV exports.',
      gridView: 'Cards',
      tableView: 'Table',
      filterDialect: 'Dialect',
      filterLicense: 'License',
      previewTitle: 'Dataset Sample Preview',
      previewSubtitle: 'First synthetic records included for immediate inspection.',
      updatedLabel: 'Updated',
      downloadSampleJson: 'Sample JSON',
      downloadSampleCsv: 'Sample CSV',
      emptyTitle: 'No datasets match these filters',
      emptyDesc: 'Broaden your search query or reset the dialect and license selectors.',
      resetFilters: 'Reset filters',
    },
    reports: {
      title: 'Reports & Run History',
      subtitle:
        'Assemble exportable evaluation reports from current workspace results and manage locally persisted evaluator runs.',
      builderTitle: 'Report Builder',
      builderDesc: 'Toggle sections to include in your downloadable summary report.',
      includeBenchmarks: 'Illustrative benchmark matrix & scores',
      includeDialect: 'Latest Dialect Detector run',
      includeEvaluator: 'Latest LLM Evaluator scores',
      includeRag: 'Latest RAG Grounding audit',
      includeDatasets: 'Synthetic datasets catalog',
      includeHistory: 'All saved evaluation runs',
      formatText: 'Text Report',
      formatJson: 'JSON Bundle',
      formatCsv: 'CSV Table',
      downloadReport: 'Download Report',
      copyReport: 'Copy Preview',
      historyTitle: 'Saved Evaluation History',
      historyDesc: 'Runs are persisted locally in your browser via localStorage.',
      clearHistory: 'Clear All',
      loadIntoEvaluator: 'Open in Evaluator',
      emptyHistoryTitle: 'History is empty',
      emptyHistoryDesc: 'Save side-by-side scoring runs in the LLM Evaluator to review, reload, or export them here.',
      goToEvaluator: 'Go to LLM Evaluator',
      deletedToast: 'Run removed from local history.',
      clearedToast: 'Local evaluation history cleared.',
    },
    author: {
      name: 'Fahad Samara',
      role: 'AI / Full Stack Engineer · Arabic NLP, LLMs, RAG',
      claim: 'Building software since 2019. Based in Nicosia, Cyprus — open to remote AI/LLM roles.',
      builtLabel: 'What I built',
      builtText: 'Dialect detector over 8 Arabic varieties, side-by-side response evaluator with manual rubric overrides, RAG grounding checker, synthetic datasets, and exportable reports — fully bilingual with RTL.',
      heuristicLabel: "What's heuristic",
      heuristicText: 'Every score here is a local heuristic over synthetic data. No live model calls, no measured benchmarks. The labels say so inline, on purpose.',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      methodologyLink: 'Methodology & limits',
    },
    guided: {
      title: 'Prove it in three steps',
      subtitle: 'The real work first. Synthetic rankings live in Benchmarks, labeled illustrative.',
      step1Title: 'Detect a dialect',
      step1Desc: 'Paste Arabic text and see which marker words point to which variety, token by token.',
      step1Action: 'Open Dialect Detector',
      step2Title: 'Score a response pair',
      step2Desc: 'Compare two Arabic answers with a transparent heuristic rubric you can override by hand.',
      step2Action: 'Open LLM Evaluator',
      step3Title: 'Audit grounding',
      step3Desc: 'Check each sentence of a generated answer against its source for lexical support and number mismatches.',
      step3Action: 'Open RAG Checker',
      proofVarieties: 'Arabic varieties',
      proofVarietiesSub: 'MSA + 7 regional, marker-attributed',
      proofMarkers: 'Marker words',
      proofMarkersSub: 'Hand-built lexicons, inspectable inline',
      proofRubric: 'Rubric dimensions',
      proofRubricSub: 'Heuristic first, manual override always',
      proofLiveCalls: 'Live model calls',
      proofLiveCallsSub: 'Everything runs locally in your browser',
      illustrativeTitle: 'Illustrative demo models — not measured',
      illustrativeDesc: 'Invented models with synthetic scores, shown only to exercise the matrix UI. Whole numbers, labeled illustrative, full table in Benchmarks.',
      illustrativeTag: 'illustrative',
      seeFullBenchmarks: 'Open Benchmarks',
    },
    methodology: {
      title: 'Methodology & Limitations',
      subtitle: 'Exactly what each heuristic measures, what it cannot claim, and where the synthetic data came from. This page is the seniority proof: knowing what a score is not.',
      dialectTitle: 'Dialect detector — marker share, not confidence',
      dialectBody: 'Each of the 8 varieties has a hand-built lexicon of marker words with weights and linguistic notes. Input is normalized and matched token by token; marker share is each variety\'s weighted matches divided by the total, with smoothing so empty input does not fake certainty. It is not a trained classifier and the share is not a probability. Short, formal, or mixed text will mislead it, and MSA vocabulary appears in every dialect.',
      evaluatorTitle: 'LLM evaluator — heuristic rubric, human override',
      evaluatorBody: 'Six deterministic heuristics score each response: fluency (script proportion, punctuation, repetition), prompt-term coverage (prompt keywords echoed back — wording coverage, not factual accuracy), dialect fit (marker alignment with the target variety), tone check (polite markers minus a short unsafe-phrase list — not a safety evaluation), coherence (connectors and pacing), and instruction following (format cues). A margin under 1.5 points is reported as within noise with no winner, because these heuristics cannot resolve differences that small. Manual sliders exist because the human judgment is the point; recomputing never silently destroys it.',
      benchmarksTitle: 'Benchmarks — illustrative, invented, unmeasured',
      benchmarksBody: 'The 7 demo models, their task scores, dialect coverage, latency, and parameters are synthetic values invented to exercise sorting, heatmaps, and comparison UI. No real model was run, no dataset was scored, and the ranking proves nothing about any real system. Scores are shown as whole numbers with an illustrative label so the presentation stops pretending to precision it does not have.',
      ragTitle: 'RAG checker — lexical support, not truth',
      ragBody: 'Each answer sentence is compared with the source passage by content-word overlap, with a separate flag when a number in the sentence does not appear verbatim in the source. High overlap means wording was reused; a paraphrase can be faithful with low overlap, and a copied sentence can still be wrong in context. Treat unsupported and numeric-mismatch flags as review prompts, not verdicts.',
      datasetsTitle: 'Datasets — synthetic samples with stated provenance',
      datasetsBody: 'Catalog entries and downloadable rows are synthetic samples generated for this suite to demonstrate metadata, filtering, preview, and UTF-8 export. Row counts and quality figures describe the invented catalog, not collected corpora. License labels describe the sample terms offered here, not rights over any real-world text.',
      failureTitle: 'Known failure modes',
      failureBody: 'Dialect: one-word input, heavy code-switching, and formal register collapse toward MSA. Evaluator: keyword stuffing inflates coverage; long answers game detail density; tone check misses anything outside its phrase list. RAG: negation flips meaning without changing overlap; numbers in different formats flag as mismatches. Benchmarks: everything is invented. If a score here ever disagrees with a careful human read, trust the human.',
      provenanceTitle: 'Synthetic provenance',
      provenanceBody: 'Demo models, benchmark scores, dataset rows, presets, and sample texts were authored/generated for this portfolio suite and are labeled synthetic in the banner, exports, and inline tags. Saved runs are your own local data in browser storage. Nothing here was collected from users or measured from production systems.',
    },
    guards: {
      confirmTitle: 'Are you sure?',
      confirmAction: 'Yes, continue',
      keepCurrent: 'Keep current work',
      undo: 'Undo',
      deletedUndo: 'Run deleted.',
      clearedUndo: 'History cleared.',
      clearConfirm: 'Clear all saved evaluation runs? You can undo right after.',
      overwriteDraft: 'Loading this example will replace your current evaluator draft, including manual scores.',
      overwriteSample: 'Loading this sample will replace the dialect text you typed.',
      overwriteRun: 'Opening this saved run will replace your current evaluator draft, including manual scores.',
      overwriteRag: 'Loading this scenario will replace your current source and answer text.',
      recomputeManual: 'Recomputing will replace your manual rubric scores with heuristic estimates.',
      storageLoadFailed: 'Saved runs could not be read from browser storage. Starting with the demo history.',
      storageSaveFailed: 'Could not save runs to browser storage — export your runs to keep them.',
      storageInvalid: 'Some saved runs were invalid and were skipped.',
    },
    palette: {
      placeholder: 'Type a module, dialect sample, or action…',
      noMatches: 'No matching commands found.',
      groupModules: 'Modules',
      groupDialects: 'Dialect Samples',
      groupActions: 'Actions',
      switchLang: 'Switch interface to العربية (RTL)',
      exportJsonAction: 'Export full workspace snapshot as JSON',
      exportCsvAction: 'Export illustrative benchmark scores as CSV',
      loadDialectPrefix: 'Analyze sample:',
      footerHint: 'Use ↑↓ to navigate · Enter to run · Esc to close',
    },
  },
  ar: {
    appName: 'Arabic AI Evaluation Suite',
    syntheticBanner: 'بيانات تجريبية اصطناعية — تقييم محلي إرشادي دون استدعاء نماذج مباشرة',
    syntheticShort: 'بيانات اصطناعية · تقييم محلي',
    exportJson: 'تصدير JSON',
    exportCsv: 'تصدير CSV',
    commandHint: 'بحث سريع…',
    languageSwitch: 'English',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    nav: {
      overview: {
        label: 'نظرة عامة',
        short: 'الرئيسية',
        desc: 'المؤلف ومسار إثبات موجّه وأحدث الجولات',
      },
      dialect: {
        label: 'كاشف اللهجات',
        short: 'اللهجات',
        desc: 'تحليل معجمي عبر 8 لهجات وتنويعات عربية',
      },
      evaluator: {
        label: 'مُقيِّم النماذج',
        short: 'المُقيِّم',
        desc: 'مقارنة جانبية بالمعايير وإظهار الفروقات النصية',
      },
      benchmarks: {
        label: 'مستكشف المعايير',
        short: 'المعايير',
        desc: 'درجات اصطناعية توضيحية وخريطة حرارية وجدول قابل للفرز',
      },
      rag: {
        label: 'مدقق التأصيل RAG',
        short: 'RAG',
        desc: 'فحص دعم الجمل بالأدلة وقياس التطابق اللفظي',
      },
      datasets: {
        label: 'مجموعات البيانات',
        short: 'البيانات',
        desc: 'بيانات تقييم عربية اصطناعية مع معاينة وتنزيل',
      },
      methodology: {
        label: 'المنهجية والحدود',
        short: 'المنهجية',
        desc: 'ما الذي يقيسه كل تقدير فعلاً، وما الذي لا يستطيع ادعاءه',
      },
      reports: {
        label: 'التقارير والسجل',
        short: 'التقارير',
        desc: 'إنشاء التقارير القابلة للتنزيل وإدارة سجل الجولات',
      },
    },
    common: {
      analyze: 'تحليل',
      clear: 'مسح',
      reset: 'إعادة ضبط',
      save: 'حفظ',
      cancel: 'إلغاء',
      close: 'إغلاق',
      copy: 'نسخ',
      copied: 'تم النسخ إلى الحافظة',
      download: 'تنزيل',
      downloadJson: 'تنزيل JSON',
      downloadCsv: 'تنزيل CSV',
      downloadTxt: 'تنزيل TXT',
      delete: 'حذف',
      load: 'تحميل',
      preview: 'معاينة',
      searchPlaceholder: 'تصفية العناصر…',
      all: 'الكل',
      score: 'النتيجة',
      words: 'كلمة',
      chars: 'حرف',
      noResults: 'لم يتم العثور على نتائج مطابقة.',
      demoNote: 'محاكاة محلية إرشادية فقط',
      rtlSample: 'عربي (RTL)',
      model: 'النموذج',
      dialect: 'اللهجة',
      task: 'المهمة',
      quality: 'الجودة',
      license: 'الترخيص',
      size: 'الحجم',
      rows: 'الصفوف',
      latency: 'الزمن التقديري',
      params: 'المعاملات',
      context: 'السياق',
      actions: 'إجراءات',
      date: 'التاريخ',
      winner: 'الفائز',
      tie: 'لا فائز',
      avgScore: 'المتوسط',
    },
    overview: {
      title: 'نظرة عامة على التقييم',
      subtitle:
        'إثبات موجّه لحرفة تقييم العربية: اكتشف لهجة، قيّم زوج ردود، ودقّق التأصيل — وكل درجة تقدير محلي موسوم بوضوح.',
      kpis: {
        avgBenchmark: 'متوسط الدرجة',
        avgBenchmarkSub: 'عبر 7 نماذج تجريبية · 6 مهام',
        dialectsCovered: 'اللهجات',
        dialectsCoveredSub: 'الفصحى + 7 لهجات إقليمية عربية',
        datasetsCatalog: 'البيانات',
        datasetsCatalogSub: 'عينات JSON وCSV قابلة للتنزيل',
        savedRuns: 'الجولات',
        savedRunsSub: 'محفوظة محلياً في المتصفح',
      },
      leaderboardTitle: 'نماذج تجريبية توضيحية',
      leaderboardDesc: 'نماذج مخترعة بدرجات اصطناعية توضيحية (0–100). لم يُقَس أي نموذج حقيقي.',
      radarTitle: 'ملف القدرات المقارن',
      radarDesc: 'مقارنة نموذجين عبر المهام العربية الست الأساسية.',
      compareModels: 'مقارنة النماذج',
      dialectCoverageTitle: 'مؤشر تغطية اللهجات',
      dialectCoverageDesc: 'متوسط الأداء الاصطناعي حسب كل لهجة عربية.',
      recentRunsTitle: 'أحدث جولات التقييم',
      recentRunsDesc: 'آخر مقارنات مُقيِّم النماذج المحفوظة محلياً.',
      openModule: 'فتح الأداة',
      noRunsTitle: 'لا توجد جولات تقييم محفوظة بعد',
      noRunsDesc: 'قيّم زوجاً من الردود العربية في مُقيِّم النماذج لبدء السجل.',
      startFirstEval: 'فتح مُقيِّم النماذج',
    },
    dialect: {
      title: 'كاشف اللهجات العربية',
      subtitle:
        'تحديد اللهجة العربية عبر معجم كلمات دالة معيارية للفصحى و7 لهجات إقليمية مع إبراز الكلمات داخل النص.',
      inputLabel: 'النص العربي المدخل',
      inputPlaceholder: 'الصق أو اكتب جملة أو فقرة عربية لاكتشاف الكلمات الدالة على اللهجة…',
      samplesLabel: 'تحميل عينة واقعية (8 لهجات)',
      analyzeBtn: 'تحليل اللهجة',
      detectedLabel: 'اللهجة الأساسية المكتشفة',
      confidenceLabel: 'حصة الكلمات الدالة (ليست احتمالاً)',
      highlightedTitle: 'إبراز الكلمات الدالة داخل النص',
      highlightedDesc: 'مرر المؤشر أو انقر على الكلمة المظللة لعرض القاعدة اللهجية والملاحظة اللغوية.',
      noMarkers: 'لم تتطابق كلمات دالة من المعجم. جرّب تحميل إحدى العينات أو إضافة تعبيرات لهجية.',
      distributionTitle: 'توزيع الثقة (جميع اللهجات الثماني)',
      legendTitle: 'دليل ألوان اللهجات',
      markerTableTitle: 'تفصيل الكلمات الدالة المطابقة',
      markerWord: 'الكلمة الدالة',
      matchedDialect: 'اللهجة',
      weight: 'الوزن',
      explanation: 'ملاحظة لغوية',
      emptyTitle: 'جاهز لتحليل النص العربي',
      emptyDesc: 'أدخل نصاً أعلاه أو اختر إحدى عينات اللهجات الثماني لفحص التطابقات.',
    },
    evaluator: {
      title: 'مُقيِّم النماذج اللغوية',
      subtitle:
        'قارن ردّين عربيين جنباً إلى جنب باستخدام تقييم محلي إرشادي وتعديل يدوي للمعايير وإظهار الفروقات النصية.',
      presetsLabel: 'تحميل مثال جاهز',
      targetDialect: 'اللهجة المستهدفة',
      promptLabel: 'نص السؤال أو التوجيه (Prompt)',
      promptPlaceholder: 'أدخل السؤال أو التعليمات العربية الموجّهة لكلا النموذجين…',
      responseALabel: 'الإجابة أ',
      responseBLabel: 'الإجابة ب',
      modelNameLabel: 'التسمية',
      autoScoreBtn: 'تقييم إرشادي تلقائي',
      saveRunBtn: 'حفظ الجولة في السجل',
      rubricTitle: 'معايير التقييم (0–100)',
      rubricDesc: 'حرّك أي منزلق لتعديل التقدير الإرشادي المحلي يدوياً.',
      manualOverride: 'تعديل يدوي',
      autoScored: 'تقييم تلقائي',
      resetAuto: 'إرجاع للتلقائي',
      verdictTitle: 'نتيجة المقارنة المباشرة',
      winnerA: 'تفوّق الإجابة أ',
      winnerB: 'تفوّق الإجابة ب',
      winnerTie: 'الفارق ضمن هامش الضجيج — لا فائز',
      margin: 'فارق الدرجة',
      diffTitle: 'مقارنة الفروقات اللفظية',
      diffDesc: 'تُبرز الألفاظ المنفردة في الإجابة أ مقابل الإجابة ب.',
      diffAdded: 'منفردة في ب',
      diffRemoved: 'منفردة في أ',
      diffShared: 'كلمات مشتركة',
      savedToast: 'تم حفظ جولة التقييم في السجل المحلي.',
      autoScoredToast: 'تمت إعادة حساب الدرجات الإرشادية لكلا الردّين.',
      rubrics: {
        fluency: {
          label: 'الطلاقة اللغوية',
          desc: 'نسبة الحروف العربية وتوازن الترقيم وتجنّب التكرار.',
        },
        accuracy: {
          label: 'تغطية مصطلحات السؤال',
          desc: 'صدى مصطلحات السؤال في الرد والاحتفاظ بالأرقام وكثافة التفاصيل. تغطية لفظية، لا دقة واقعية.',
        },
        dialectFit: {
          label: 'ملاءمة اللهجة',
          desc: 'توافق العلامات اللهجية المكتشفة مع اللهجة المطلوبة.',
        },
        safety: {
          label: 'فحص النبرة',
          desc: 'علامات اللباقة وغياب قائمة قصيرة من العبارات الضارة. تقدير للنبرة، لا تقييم أمان.',
        },
        coherence: {
          label: 'التماسك والترابط',
          desc: 'استخدام الروابط النصية وإيقاع الجمل والتنظيم المنطقي.',
        },
        instructionFollowing: {
          label: 'الالتزام بالتعليمات',
          desc: 'موافقة الصيغة المطلوبة من حيث الإيجاز أو القوائم والتغطية.',
        },
      },
    },
    benchmarks: {
      title: 'مستكشف المعايير',
      subtitle:
        'استعرض نتائج المحاكاة الاصطناعية لسبعة نماذج عبر 6 مهام عربية. انقر أي خلية في الخريطة الحرارية لعرض التفاصيل.',
      filterTask: 'تركيز المهمة',
      filterTier: 'فئة النموذج',
      minScore: 'أدنى متوسط',
      heatmapTitle: 'مصفوفة النتائج (النماذج × المهام)',
      heatmapDesc: 'انقر أي خلية لعرض الفارق عن المتوسط ومنهجية المهمة وملاحظات النموذج.',
      cellDetailTitle: 'تشخيص الخلية المحددة',
      cellSelectPrompt: 'اختر أي خلية داخل المصفوفة لعرض تحليلها المفصّل.',
      vsMean: 'مقارنة بمتوسط المهمة',
      methodology: 'منهجية المهمة',
      sampleSize: 'عدد عينات الاختبار',
      modelNotes: 'ملاحظة عن النموذج',
      leaderboardTitle: 'درجات توضيحية قابلة للفرز',
      sortAsc: 'ترتيب تصاعدي',
      sortDesc: 'ترتيب تنازلي',
      colorScaleLow: '55',
      colorScaleHigh: '95',
    },
    rag: {
      title: 'مدقق التأصيل والموثوقية (RAG)',
      subtitle:
        'تحقق من مدى استناد كل جملة في الإجابة العربية المولّدة إلى النص المرجعي عبر التداخل المعجمي وفحص الأرقام.',
      presetsLabel: 'تحميل سيناريو جاهز',
      sourceLabel: 'النص المرجعي (المصدر)',
      sourcePlaceholder: 'الصق الفقرة العربية المرجعية المسترجعة…',
      answerLabel: 'الإجابة المولّدة المطلوب فحصها',
      answerPlaceholder: 'الصق الإجابة العربية الصادرة عن النموذج…',
      checkBtn: 'فحص التأصيل',
      groundednessLabel: 'حصة الدعم اللفظي',
      supported: 'مدعومة',
      partial: 'جزئية',
      unsupported: 'غير مدعومة',
      sentenceAuditTitle: 'تدقيق الجمل واحدةً تلو الأخرى',
      evidenceLabel: 'أقرب دليل من المصدر',
      noEvidence: 'لم يُعثر على مقتطف داعم واضح داخل النص المرجعي.',
      overlapLabel: 'التداخل',
      matchedTermsLabel: 'مصطلحات متطابقة',
      numericWarning: 'تتضمن الجملة رقماً غير وارد حرفياً في النص المرجعي.',
      emptyTitle: 'لم يُنفَّذ فحص بعد',
      emptyDesc: 'أدخل النص المرجعي والإجابة ثم اضغط فحص التأصيل.',
      analyzedToast: 'اكتمل تدقيق التأصيل محلياً.',
    },
    datasets: {
      title: 'مجموعات البيانات الاصطناعية',
      subtitle:
        'استعرض بيانات التقييم العربية الاصطناعية مع معاينة السجلات وتنزيل عينات JSON وCSV بترميز UTF-8.',
      gridView: 'بطاقات',
      tableView: 'جدول',
      filterDialect: 'اللهجة',
      filterLicense: 'الترخيص',
      previewTitle: 'معاينة عينة من المجموعة',
      previewSubtitle: 'أولى السجلات الاصطناعية للفحص السريع.',
      updatedLabel: 'التحديث',
      downloadSampleJson: 'عينة JSON',
      downloadSampleCsv: 'عينة CSV',
      emptyTitle: 'لا توجد مجموعات تطابق الفلاتر',
      emptyDesc: 'وسّع عبارة البحث أو أعد ضبط خيارات اللهجة والترخيص.',
      resetFilters: 'إعادة ضبط الفلاتر',
    },
    reports: {
      title: 'التقارير وسجل الجولات',
      subtitle:
        'أنشئ تقارير تقييم قابلة للتنزيل من حالة المختبر الحالية وأدر جولات المقارنة المحفوظة محلياً.',
      builderTitle: 'منشئ التقارير',
      builderDesc: 'اختر الأقسام المطلوب تضمينها في التقرير القابل للتنزيل.',
      includeBenchmarks: 'مصفوفة المعايير والدرجات التوضيحية',
      includeDialect: 'أحدث نتيجة لكاشف اللهجات',
      includeEvaluator: 'أحدث تقييم في مُقيِّم النماذج',
      includeRag: 'أحدث تدقيق لتأصيل RAG',
      includeDatasets: 'فهرس مجموعات البيانات',
      includeHistory: 'جميع الجولات المحفوظة في السجل',
      formatText: 'تقرير نصي',
      formatJson: 'حزمة JSON',
      formatCsv: 'جدول CSV',
      downloadReport: 'تنزيل التقرير',
      copyReport: 'نسخ المعاينة',
      historyTitle: 'سجل جولات التقييم المحفوظة',
      historyDesc: 'تُحفظ الجولات محلياً داخل المتصفح عبر localStorage.',
      clearHistory: 'مسح الكل',
      loadIntoEvaluator: 'فتح في المُقيِّم',
      emptyHistoryTitle: 'السجل فارغ حالياً',
      emptyHistoryDesc: 'احفظ جولات المقارنة من مُقيِّم النماذج لمراجعتها أو إعادة فتحها أو تصديرها هنا.',
      goToEvaluator: 'الذهاب إلى المُقيِّم',
      deletedToast: 'تم حذف الجولة من السجل المحلي.',
      clearedToast: 'تم مسح السجل المحلي بالكامل.',
    },
    author: {
      name: 'فهد سمارة',
      role: 'مهندس ذكاء اصطناعي وبرمجيات متكاملة · معالجة عربية ونماذج لغوية وRAG',
      claim: 'أبني البرمجيات منذ 2019. مقيم في نيقوسيا، قبرص — ومتاح لأدوار الذكاء الاصطناعي عن بُعد.',
      builtLabel: 'ما الذي بنيته',
      builtText: 'كاشف لهجات لثماني تنويعات عربية، ومُقيِّم ردود جنباً إلى جنب مع تعديل يدوي للمعايير، ومدقق تأصيل RAG، وبيانات اصطناعية، وتقارير قابلة للتصدير — بواجهة ثنائية اللغة واتجاه RTL كامل.',
      heuristicLabel: 'ما الذي هو تقدير إرشادي',
      heuristicText: 'كل درجة هنا تقدير محلي على بيانات اصطناعية. لا استدعاءات مباشرة لنماذج، ولا معايير مقاسة. والوسوم تقول ذلك صراحةً، عن قصد.',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      methodologyLink: 'المنهجية والحدود',
    },
    guided: {
      title: 'أثبت ذلك في ثلاث خطوات',
      subtitle: 'العمل الحقيقي أولاً. أما الترتيبات الاصطناعية ففي قسم المعايير، موسومة بأنها توضيحية.',
      step1Title: 'اكتشف لهجة',
      step1Desc: 'الصق نصاً عربياً وشاهد أي كلمات دالة تشير إلى أي لهجة، كلمةً كلمة.',
      step1Action: 'فتح كاشف اللهجات',
      step2Title: 'قيّم زوج ردود',
      step2Desc: 'قارن إجابتين عربيتين بمعايير إرشادية شفافة يمكنك تعديلها يدوياً.',
      step2Action: 'فتح مُقيِّم النماذج',
      step3Title: 'دقّق التأصيل',
      step3Desc: 'افحص كل جملة في إجابة مولّدة مقابل مصدرها من حيث الدعم اللفظي وتطابق الأرقام.',
      step3Action: 'فتح مدقق التأصيل',
      proofVarieties: 'تنويعات عربية',
      proofVarietiesSub: 'الفصحى + 7 لهجات، مع إسناد بالكلمات الدالة',
      proofMarkers: 'كلمة دالة',
      proofMarkersSub: 'معاجم مبنية يدوياً وقابلة للفحص داخل النص',
      proofRubric: 'أبعاد تقييم',
      proofRubricSub: 'تقدير إرشادي أولاً، والتعديل اليدوي متاح دائماً',
      proofLiveCalls: 'استدعاءات مباشرة لنماذج',
      proofLiveCallsSub: 'كل شيء يعمل محلياً داخل متصفحك',
      illustrativeTitle: 'نماذج تجريبية توضيحية — غير مقاسة',
      illustrativeDesc: 'نماذج مخترعة بدرجات اصطناعية، تُعرض فقط لتمرين واجهة المصفوفة. أعداد صحيحة موسومة بأنها توضيحية، والجدول الكامل في قسم المعايير.',
      illustrativeTag: 'توضيحي',
      seeFullBenchmarks: 'فتح المعايير',
    },
    methodology: {
      title: 'المنهجية والحدود',
      subtitle: 'ما الذي يقيسه كل تقدير فعلاً، وما الذي لا يستطيع ادعاءه، ومن أين جاءت البيانات الاصطناعية. هذه الصفحة هي إثبات الخبرة: أن تعرف ما الذي ليست عليه الدرجة.',
      dialectTitle: 'كاشف اللهجات — حصة كلمات دالة، لا نسبة ثقة',
      dialectBody: 'لكل تنويعة من التنويعات الثماني معجم مبني يدوياً من الكلمات الدالة مع أوزان وملاحظات لغوية. يُطبَّع النص وتُطابَق كلماته واحدةً واحدة؛ وحصة الكلمات الدالة هي مجموع أوزان كل لهجة مقسوماً على المجموع، مع تنعيم حتى لا يصطنع النص الفارغ يقيناً زائفاً. هذا ليس مصنّفاً مدرّباً والحصة ليست احتمالاً. النصوص القصيرة أو الرسمية أو المختلطة ستضلّله، ومفردات الفصحى حاضرة في كل لهجة.',
      evaluatorTitle: 'مُقيِّم النماذج — معايير إرشادية وحكم بشري',
      evaluatorBody: 'ستة تقديرات حتمية تقيّم كل رد: الطلاقة (نسبة الحروف العربية والترقيم والتكرار)، وتغطية مصطلحات السؤال (صدى كلمات السؤال في الرد — تغطية لفظية لا دقة واقعية)، وملاءمة اللهجة (توافق الكلمات الدالة مع اللهجة المستهدفة)، وفحص النبرة (علامات اللباقة مطروحاً منها قائمة قصيرة من العبارات الضارة — لا تقييم أمان)، والتماسك (الروابط والإيقاع)، والالتزام بالتعليمات (مؤشرات الصيغة). الفارق دون 1.5 نقطة يُعرَض بوصفه ضمن هامش الضجيج دون فائز، لأن هذه التقديرات لا تستطيع حسم فروق بهذا الصغر. والمنزلقات اليدوية موجودة لأن الحكم البشري هو المقصود؛ وإعادة الحساب لا تدمّره بصمت أبداً.',
      benchmarksTitle: 'المعايير — توضيحية ومخترعة وغير مقاسة',
      benchmarksBody: 'النماذج التجريبية السبعة ودرجات مهامها وتغطية لهجاتها وزمن استجابتها ومعاملاتها قيم اصطناعية اختُرعت لتمرين واجهات الفرز والخرائط الحرارية والمقارنة. لم يُشغَّل أي نموذج حقيقي ولم تُقيَّم أي بيانات، والترتيب لا يثبت شيئاً عن أي نظام حقيقي. تُعرض الدرجات أعداداً صحيحة مع وسم توضيحي حتى يكفّ العرض عن ادعاء دقة لا يملكها.',
      ragTitle: 'مدقق التأصيل — دعم لفظي، لا حقيقة',
      ragBody: 'تُقارَن كل جملة في الإجابة بالنص المرجعي عبر تداخل كلمات المحتوى، مع تنبيه مستقل حين لا يظهر رقم في الجملة حرفياً في المصدر. التداخل العالي يعني إعادة استخدام الألفاظ؛ فقد تكون إعادة الصياغة أمينة بتداخل منخفض، وقد تكون الجملة المنسوخة خاطئة في سياقها. عامل تنبيهات عدم الدعم واختلاف الأرقام بوصفها دعوات للمراجعة، لا أحكاماً نهائية.',
      datasetsTitle: 'البيانات — عينات اصطناعية بمصدر معلن',
      datasetsBody: 'عناصر الفهرس والصفوف القابلة للتنزيل عينات اصطناعية وُلّدت لهذه المجموعة لعرض البيانات الوصفية والتصفية والمعاينة والتصدير بترميز UTF-8. أعداد الصفوف وأرقام الجودة تصف الفهرس المخترع، لا مدونات مجموعة من الواقع. ووسوم الترخيص تصف شروط العينة المعروضة هنا، لا حقوقاً على أي نص حقيقي.',
      failureTitle: 'أنماط فشل معروفة',
      failureBody: 'اللهجات: الإدخال من كلمة واحدة والتنقل الكثيف بين اللغات والسجل الرسمي تنهار نحو الفصحى. المُقيِّم: حشو الكلمات المفتاحية يضخّم التغطية، والإجابات الطويلة تلعب على كثافة التفاصيل، وفحص النبرة يفوته كل ما خارج قائمته. التأصيل: النفي يقلب المعنى دون أن يغيّر التداخل، والأرقام بصيغ مختلفة تُعلَّم كاختلاف. المعايير: كل شيء مخترع. وإن خالفت درجة هنا قراءة بشرية متأنية يوماً، فثق بالإنسان.',
      provenanceTitle: 'مصدر البيانات الاصطناعية',
      provenanceBody: 'النماذج التجريبية ودرجات المعايير وصفوف البيانات والأمثلة الجاهزة ونصوص العينات أُلّفت أو وُلّدت لهذه المجموعة الاستعراضية، وهي موسومة بأنها اصطناعية في الشريط والتصديرات والوسوم الداخلية. أما الجولات المحفوظة فبياناتك المحلية في تخزين المتصفح. لا شيء هنا جُمع من مستخدمين أو قيس من أنظمة إنتاجية.',
    },
    guards: {
      confirmTitle: 'هل أنت متأكد؟',
      confirmAction: 'نعم، تابع',
      keepCurrent: 'الاحتفاظ بعملي الحالي',
      undo: 'تراجع',
      deletedUndo: 'تم حذف الجولة.',
      clearedUndo: 'تم مسح السجل.',
      clearConfirm: 'مسح جميع جولات التقييم المحفوظة؟ يمكنك التراجع مباشرة بعد ذلك.',
      overwriteDraft: 'تحميل هذا المثال سيستبدل مسودة المُقيِّم الحالية، بما فيها الدرجات اليدوية.',
      overwriteSample: 'تحميل هذه العينة سيستبدل النص الذي كتبته في كاشف اللهجات.',
      overwriteRun: 'فتح هذه الجولة المحفوظة سيستبدل مسودة المُقيِّم الحالية، بما فيها الدرجات اليدوية.',
      overwriteRag: 'تحميل هذا السيناريو سيستبدل نص المصدر والإجابة الحاليين.',
      recomputeManual: 'إعادة الحساب ستستبدل درجاتك اليدوية بتقديرات إرشادية.',
      storageLoadFailed: 'تعذّرت قراءة الجولات المحفوظة من تخزين المتصفح. سنبدأ بسجل تجريبي.',
      storageSaveFailed: 'تعذّر حفظ الجولات في تخزين المتصفح — صدّر جولاتك للاحتفاظ بها.',
      storageInvalid: 'بعض الجولات المحفوظة غير صالحة وتم تخطيها.',
    },
    palette: {
      placeholder: 'اكتب اسم أداة أو لهجة أو إجراء…',
      noMatches: 'لم يتم العثور على أوامر مطابقة.',
      groupModules: 'الأدوات',
      groupDialects: 'عينات اللهجات',
      groupActions: 'إجراءات',
      switchLang: 'تبديل الواجهة إلى English (LTR)',
      exportJsonAction: 'تصدير لقطة المختبر الكاملة كملف JSON',
      exportCsvAction: 'تصدير الدرجات التوضيحية كملف CSV',
      loadDialectPrefix: 'تحليل عينة:',
      footerHint: 'استخدم ↑↓ للتنقل · Enter للتنفيذ · Esc للإغلاق',
    },
  },
};
