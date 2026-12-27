# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and AI/NLP engineers evaluating Fahad Samara for remote AI/LLM roles. They arrive from a CV or LinkedIn link, give the surface minutes, and need to judge seniority, Arabic NLP depth, and evaluation honesty quickly. Secondary: Arabic-speaking practitioners exploring dialect detection, response comparison, and grounding checks hands-on.

## Product Purpose

A bilingual (EN/AR, full RTL) evaluation workbench built by Fahad Samara, AI / Full Stack engineer building software since 2019, based in Nicosia, Cyprus and open to remote AI/LLM roles. It demonstrates Arabic dialect detection across 8 varieties, side-by-side LLM response scoring with manual rubric overrides, synthetic benchmark exploration, RAG grounding checks, synthetic dataset samples, and exportable reports. Success means a visitor can run the three core proofs (detect a dialect, score a pair, audit grounding), understand exactly what is heuristic versus measured, and reach the author.

## Positioning

Arabic-first evaluation craft with structural honesty: every score is a local heuristic over synthetic data, labeled as such inline, with marker-level attribution a reviewer can inspect. No live model calls, no invented measurement validity, no anonymous dashboard.

## Operating Context

Visitors evaluate in a browser, often from a shared link on desktop or mobile, in English or Arabic. Workflows: guided proof path on Overview, dialect sample analysis, evaluator presets and saved runs (localStorage), benchmark matrix inspection, RAG sentence audit, dataset sample download, report export (JSON/CSV/text). Modules are deep-linkable by URL hash so a specific surface can be shared.

## Capabilities and Constraints

- Dialect detector: weighted marker-word lexicons for MSA + 7 regional varieties, inline span attribution, marker share distribution. Lexicon matching, not a trained classifier.
- LLM evaluator: deterministic heuristic rubric (fluency, prompt-term coverage, dialect fit, tone check, coherence, instruction following) with manual overrides and token diff. Heuristic estimates, not model-graded evaluation.
- Benchmarks: synthetic demo models and scores, illustrative only, clearly labeled; no real model was measured.
- RAG checker: lexical overlap plus numeric-mismatch flags per sentence. Overlap is evidence of wording reuse, not proof of truth.
- Datasets: synthetic samples with stated provenance; downloads are samples, not production corpora.
- Terminology must stay honest: marker share (not confidence), margin within noise / no winner (not statistical tie), tone check (not safety), prompt-term coverage (not accuracy), lexical support share (not groundedness as truth).
- No email or phone is published in the product. Author links: GitHub and LinkedIn only.
- All interface copy exists in English and Arabic; Arabic is a first-class RTL experience, not a translation afterthought.

## Brand Commitments

Product name: Arabic AI Evaluation Suite. Author: Fahad Samara — GitHub https://github.com/fahad0samara, LinkedIn https://cy.linkedin.com/in/fahad-samara. Voice: direct, specific, honest about limits; synthetic/heuristic disclosure is never truncated or buried.

## Evidence on Hand

Live product and public source repository; synthetic datasets and demo models generated for this suite (no external benchmark results, testimonials, or measured model claims exist — do not fabricate any). Saved evaluation runs are the visitor's own local data.

## Product Principles

1. Honesty is structural: illustrative and heuristic labels travel with every score, not in a footnote.
2. Proof before ranking: interactive Arabic evaluation first, synthetic leaderboards last and labeled.
3. The author is present: who built this and what is heuristic is visible on the first screen.
4. Arabic is the material, not a locale toggle: RTL, dialect geography, and script handling lead.
5. Never destroy user work silently: confirm or undo destructive and overwriting actions.

## Accessibility & Inclusion

Keyboard-operable navigation and dialogs with focus management, visible focus rings, reduced-motion support, text labels alongside color encoding, and touch targets sized for mobile. Arabic and English carry equal information.
