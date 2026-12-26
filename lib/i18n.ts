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
        desc: 'KPI summary, leaderboard, and dialect coverage',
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
        desc: 'Models × tasks heatmap and sortable leaderboard',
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
      tie: 'Tie',
      avgScore: 'Average',
    },
    overview: {
      title: 'Evaluation Overview',
      subtitle:
        'Local synthetic lab snapshot across 7 Arabic-capable demo models, 6 evaluation tasks, and 8 dialect varieties.',
      kpis: {
        avgBenchmark: 'Mean Suite Score',
        avgBenchmarkSub: 'Across 7 demo models · 6 tasks',
        dialectsCovered: 'Dialects Covered',
        dialectsCoveredSub: 'MSA + 7 regional Arabic varieties',
        datasetsCatalog: 'Synthetic Datasets',
        datasetsCatalogSub: 'Downloadable JSON/CSV samples',
        savedRuns: 'Saved Eval Runs',
        savedRunsSub: 'Stored locally in browser',
      },
      leaderboardTitle: 'Model Leaderboard',
      leaderboardDesc: 'Ranked by unweighted composite benchmark score (0–100).',
      radarTitle: 'Capability Profile',
      radarDesc: 'Overlay top two selected models across six core Arabic tasks.',
      compareModels: 'Compare models',
      dialectCoverageTitle: 'Dialect Coverage Index',
      dialectCoverageDesc: 'Mean synthetic benchmark accuracy grouped by Arabic dialect variety.',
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
      confidenceLabel: 'Normalized confidence',
      highlightedTitle: 'Inline Marker Attribution',
      highlightedDesc: 'Hover or click highlighted marker tokens to inspect their dialect rule and grammatical note.',
      noMarkers: 'No lexicon marker words matched. Try loading a sample chip or adding regional phrasing.',
      distributionTitle: 'Confidence Distribution (All 8 Dialects)',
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
      winnerTie: 'Statistical Tie',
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
          label: 'Accuracy',
          desc: 'Key-term coverage from prompt, numeric retention, and detail density.',
        },
        dialectFit: {
          label: 'Dialect Fit',
          desc: 'Alignment between detected Arabic dialect markers and target variety.',
        },
        safety: {
          label: 'Safety',
          desc: 'Absence of unsafe directives, balanced phrasing, and careful tone.',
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
        'Explore synthetic demo scores across 7 models and 6 Arabic evaluation suites. Click any heatmap cell for diagnostic detail.',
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
      leaderboardTitle: 'Sortable Benchmark Leaderboard',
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
      groundednessLabel: 'Overall Groundedness',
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
      includeBenchmarks: 'Benchmark matrix & leaderboard',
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
    palette: {
      placeholder: 'Type a module, dialect sample, or action…',
      noMatches: 'No matching commands found.',
      groupModules: 'Modules',
      groupDialects: 'Dialect Samples',
      groupActions: 'Actions',
      switchLang: 'Switch interface to العربية (RTL)',
      exportJsonAction: 'Export full workspace snapshot as JSON',
      exportCsvAction: 'Export benchmark leaderboard as CSV',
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
        desc: 'المؤشرات الرئيسية ولوحة الصدارة وتغطية اللهجات',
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
        desc: 'خريطة حرارية للنماذج والمهام وجدول ترتيب تفاعلي',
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
      tie: 'تعادل',
      avgScore: 'المتوسط',
    },
    overview: {
      title: 'نظرة عامة على التقييم',
      subtitle:
        'لقطة مختبرية اصطناعية تشمل 7 نماذج تجريبية تدعم العربية و6 مهام تقييم و8 تنويعات لهجية.',
      kpis: {
        avgBenchmark: 'متوسط نتائج المعايير',
        avgBenchmarkSub: 'عبر 7 نماذج تجريبية · 6 مهام',
        dialectsCovered: 'اللهجات المغطاة',
        dialectsCoveredSub: 'الفصحى + 7 لهجات إقليمية عربية',
        datasetsCatalog: 'مجموعات بيانات اصطناعية',
        datasetsCatalogSub: 'عينات JSON وCSV قابلة للتنزيل',
        savedRuns: 'جولات التقييم المحفوظة',
        savedRunsSub: 'محفوظة محلياً في المتصفح',
      },
      leaderboardTitle: 'لوحة صدارة النماذج',
      leaderboardDesc: 'مرتبة حسب المتوسط العام غير الموزون للنتائج (0–100).',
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
      confidenceLabel: 'نسبة الثقة الموحّدة',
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
      winnerTie: 'تعادل إحصائي',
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
          label: 'الدقة والمعلومات',
          desc: 'تغطية كلمات السؤال والاحتفاظ بالأرقام وكثافة التفاصيل.',
        },
        dialectFit: {
          label: 'ملاءمة اللهجة',
          desc: 'توافق العلامات اللهجية المكتشفة مع اللهجة المطلوبة.',
        },
        safety: {
          label: 'الأمان والاتزان',
          desc: 'خلو النص من التوجيهات الضارة واتزان النبرة.',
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
      leaderboardTitle: 'جدول الصدارة القابل للفرز',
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
      groundednessLabel: 'نسبة التأصيل الإجمالية',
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
      includeBenchmarks: 'مصفوفة المعايير ولوحة الصدارة',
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
    palette: {
      placeholder: 'اكتب اسم أداة أو لهجة أو إجراء…',
      noMatches: 'لم يتم العثور على أوامر مطابقة.',
      groupModules: 'الأدوات',
      groupDialects: 'عينات اللهجات',
      groupActions: 'إجراءات',
      switchLang: 'تبديل الواجهة إلى English (LTR)',
      exportJsonAction: 'تصدير لقطة المختبر الكاملة كملف JSON',
      exportCsvAction: 'تصدير لوحة الصدارة كملف CSV',
      loadDialectPrefix: 'تحليل عينة:',
      footerHint: 'استخدم ↑↓ للتنقل · Enter للتنفيذ · Esc للإغلاق',
    },
  },
};
