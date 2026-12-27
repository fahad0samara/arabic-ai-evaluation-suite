---
title: "Arabic AI Evaluation Suite"
max_score: 40
na_heuristics: 
p0_count: 3
p1_count: 10
p2_count: 16
p3_count: 3
pr: 
target: Arabic AI Evaluation Suite
url: "https://arabic-ai-evaluation-suite.vercel.app"
total_score: 17
heuristics: [{"n":1,"score":2},{"n":2,"score":2},{"n":3,"score":1},{"n":4,"score":2},{"n":5,"score":1},{"n":6,"score":2},{"n":7,"score":2},{"n":8,"score":2},{"n":9,"score":2},{"n":10,"score":1}]
target_identity: "url:https://arabic-ai-evaluation-suite.vercel.app/"
timestamp: 2026-12-27T01-12-06Z
slug: arabic-ai-evaluation-suite-vercel-app
closed: true
---
Method: dual-agent (A: design review · B: detector/browser evidence)

# Critique: Arabic AI Evaluation Suite
Target: https://arabic-ai-evaluation-suite.vercel.app · Mode: Operate

## Design Health Score
| # | Heuristic | Score | Key Issue |
|---|---|---:|---|
| 1 | Visibility of System Status | 2/4 | Fake 110ms skeleton, silent storage failure, unconditional success toasts (F9, F10, F11 -> 3) |
| 2 | Match System / Real World | 2/4 | "Normalized confidence", "Statistical Tie" imply rigor heuristics don't have (F2, F3, F4 -> 3) |
| 3 | User Control and Freedom | 1/4 | No routing/deep links; delete/clear/overwrite without undo or confirm (F5, F6, F7, F8 -> 2) |
| 4 | Consistency and Standards | 2/4 | Icon-color chaos, English app name in Arabic mode, score-band drift (F20, F21, F22 -> 3) |
| 5 | Error Prevention | 1/4 | Drafts/samples/presets/manual scores silently overwritten (F6, F7, F8, F23 -> 2) |
| 6 | Recognition Rather Than Recall | 2/4 | 8 dialect colors, hidden palette on mobile, unexplained bands (F13, F14, F15 -> 3) |
| 7 | Flexibility and Efficiency | 2/4 | Cmd-K and exports real; no deep links/shareable state (F5, F24, F25 -> 3) |
| 8 | Aesthetic and Minimalist Design | 2/4 | Glass/glow/gradient cliché; Overview duplicates Benchmarks (F1, F12, F26 -> 3) |
| 9 | Error Recovery | 2/4 | Storage/export errors swallowed or reported as success (F10, F11, F27 -> 3) |
| 10 | Help and Documentation | 1/4 | No methodology, limitations, scoring explanation, author page (F3, F28, F29 -> 2) |
| **Total** | | **17/40** | **Poor** |

## Design Specificity Verdict
Category-interchangeable shell, product-specific content. Near-black canvas, violet/cyan glows, glass panels, Inter, sidebar, KPI cards, leaderboard, command palette: any 2024-2026 dark AI dashboard. The authored material (8 Arabic varieties, marker attribution, dialect fit, RAG sentence audit, full RTL) is trapped in a generic SaaS costume. Fahad is absent: no name, role, GitHub, case-study narrative, or contact path. A hiring manager lands on a synthetic leaderboard of invented models and is asked to admire numbers that prove nothing about the candidate.
Deterministic scan: unavailable, not clean. Detector/measure on the live URL failed before loading the page (no launchable Chrome/Chromium for the impeccable engine in this environment); 0 rules evaluated, desktop and 390x844 mobile both unmeasured, align/optical unmeasured. No overlay injection (no mutable browser automation in delegated run).

## Overall Impression
Intrigue -> suspicion -> fatigue -> anticlimax. Dense dark workbench signals serious AI tool; amber synthetic banner and invented models convert that to suspicion; seven equal modules impose homework with no guided path; the likely peak (inline Arabic marker attribution) is buried as module 2 of 7; no climax, no author reveal, no hire-me moment. Cognitive load: 7 of 8 checklist items fail (only grouping passes). Decision points over 4 options: sidebar 7, palette 18, dialect samples 8, leaderboard rows 7, report builder 6 toggles + 3 formats.

## What's Working
1. Honesty is structural: synthetic banner, "heuristic local simulation only", export disclaimer, rubric copy admitting what scores measure. Most senior signal in the product; fake-precision presentation then undermines it.
2. Real bilingual commitment: complete Arabic table, dir/lang switching, logical properties, IBM Plex Sans Arabic, larger Arabic line-height.
3. Operate craft: Cmd-K palette with Arabic keywords, JSON/CSV export, localStorage persistence, print stylesheet, prefers-reduced-motion, visible focus ring, useful empty states.

## Priority Issues
- [F1 · P0] Anonymous flagship. Why: portfolio piece with no author/role/GitHub/hiring narrative fails its actual job. Fix: author identity block + "what I built / what's heuristic" case-study link. Suggested command: $impeccable shape
- [F2 · P0] Invented-model leaderboard with one-decimal scores as first screen. Why: precision theater; fabricated ranking is the first proof offered. Fix: demote below a real interactive proof, label scores illustrative inline, drop decimals. Suggested command: $impeccable distill
- [F3 · P0] Overclaiming vocabulary ("normalized confidence", "statistical tie", "safety", "accuracy"). Why: NLP engineers read naivete, not rigor. Fix: honest terms (marker share, margin within noise, tone check, prompt-term coverage) + Methodology & Limitations view. Suggested command: $impeccable clarify
- [F12 · P1] Overview duplicates Benchmarks; neither is the guided entry. Fix: Overview as guided proof path (detect dialect, score a pair, audit grounding); Benchmarks sole leaderboard. Suggested command: $impeccable layout
- [F5 · P1] No URL routing/deep links; refresh resets, back exits, nothing shareable with a hiring manager. Fix: sync module/run/preset to URL, restore on load. Suggested command: $impeccable harden

## Persona Red Flags
- Alex (power user): Cmd-K then dead end; no deep links/shortcuts, fake skeleton, hidden exports. "Pretty demo, not a tool" in 60s.
- Sam (accessibility): drawer without dialog semantics/focus trap (F19), palette without combobox semantics (F25), 10-11px low-contrast microtype (F17), truncated disclaimer (F16), 8-color encoding (F13), sub-44px targets (F18).
- Jordan (first-timer): 7 modules, 4 KPIs, fake leaderboard, jargon, no start-here; reads warning, concludes "it's fake", leaves.
- Hiring manager: no name/role/GitHub, invented models, synthetic scores; senior signals require excavation; surface argues AI-generated dashboard.
- Arabic NLP engineer: every metric term overclaims by one notch; banner knows it isn't a real evaluator, labels don't.

## Minor Observations
F9 fake skeleton, F13-F15 recall burdens, F17 microtype, F18 touch targets, F20 icon rainbow, F21 half-localized name, F22 export labels, F24 shortcuts, F26 glass/glow tax, F27 transient toasts, F29 OG/metadata, F30 dataset provenance, F31 language persistence, F32 font payload.

## Questions to Consider
1. If models/scores/datasets/runs are synthetic, what should the visitor believe at the end, and why isn't that the first screen?
2. Why does a flagship proving your seniority contain your name zero times?
3. Which single module polished to excellence would get you hired, and why are six others diluting it?
4. Would you defend "88.9 vs 87.3" and "Statistical Tie" to an evaluation specialist?
5. Why does the visual identity look designed for English SaaS and then translated, when Arabic/RTL is your rarest skill?

## All Findings
Total: 32 findings (P0: 3, P1: 10, P2: 16, P3: 3).
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P0 | 8 | Shell/header/metadata | No author, role, GitHub, hiring narrative | Author identity block + case-study link |
| F2 | P0 | 2 | Overview leaderboard | Invented models, one-decimal scores, precision theater | Demote below interactive proof; label illustrative; drop decimals |
| F3 | P0 | 2,10 | i18n dialect/evaluator/rag copy | Overclaiming metric vocabulary | Honest terms + Methodology & Limitations view |
| F4 | P1 | 2 | Overview KPIs | Meaningless synthetic aggregates, KPI cosplay | Proof KPIs: dialects, markers, rubric dims, 0 live calls |
| F5 | P1 | 3,7 | activeModule state | No routing/deep links; refresh resets | Sync module/run to URL; restore on load |
| F6 | P1 | 3,5 | Delete/clear history | Immediate destructive actions, no undo/confirm | Confirm clear-all; undo toast >=8s |
| F7 | P1 | 3,5 | Preset/sample/run loaders | Silent draft overwrite | Dirty-draft confirm or stash/restore previous |
| F8 | P1 | 3,5 | Recompute auto scores | Wipes manual overrides silently | Confirm, or preserve manual side-by-side |
| F9 | P2 | 1 | 110ms module skeleton | Fake loading for instant local content | Remove; animate entry only |
| F10 | P1 | 1,9 | localStorage effects | Swallowed errors, unvalidated JSON.parse | Schema-validate; toast persist failure |
| F11 | P2 | 1,9 | Export/RAG toasts | Unconditional success claims | Verify; report outcome not completion |
| F12 | P1 | 8 | Overview vs Benchmarks | Duplicated dashboard, no guided entry | Guided proof path; Benchmarks sole leaderboard |
| F13 | P2 | 6 | 8 dialect colors | Color-only encoding, recall burden | Text label/abbreviation on token |
| F14 | P2 | 6 | Mobile header | Search/export hidden in drawer | Visible search icon; export in module headers |
| F15 | P2 | 6 | Score bands | Unlabeled band semantics | Label bands inline, text not color alone |
| F16 | P1 | 4 | Synthetic banner truncate | Disclaimer truncates on small screens | Wrap to two lines; never truncate disclosure |
| F17 | P2 | 8 | Type scale | 14px base, 10-11px low-contrast microtype | 15-16px body, min 12px labels, WCAG AA audit |
| F18 | P2 | 3 | Header touch targets | ~24-28px targets | 40-44px hit areas |
| F19 | P1 | 3,6 | Mobile drawer | No dialog semantics/Esc/focus trap | Dialog role, aria-expanded, Esc, trap, focus return |
| F20 | P2 | 4 | Palette icon colors | Decorative color rainbow, no meaning | One nav accent, one action, semantic status only |
| F21 | P2 | 4 | Arabic appName | English product name in Arabic mode | Translate/transliterate; English as subtitle |
| F22 | P3 | 4 | Export buttons | Bare JSON/CSV labels lose verb | Keep verb or single Export menu |
| F23 | P2 | 5 | Inputs | No empty/non-Arabic/length guardrails | Validate before scoring with stated limits |
| F24 | P2 | 7 | Keyboard | Cmd-K only, no module/save/analyze shortcuts | Documented shortcuts in palette footer |
| F25 | P2 | 7 | CommandPalette | No combobox semantics, stale query, no Arabic normalization | Proper combobox, scrollIntoView, reset, normalize Arabic |
| F26 | P2 | 8 | Glass/glow system | Saturated AI-dashboard pattern, GPU tax | Solid surfaces, one accent, spend budget on Arabic type |
| F27 | P2 | 9 | Toasts 3400ms | Transient-only feedback, miss toast = miss outcome | Persistent in-module results; longer toasts |
| F28 | P1 | 10 | Whole app | No methodology/limitations surface | Methodology module with failure modes + provenance |
| F29 | P2 | 10 | Metadata | English-only, no OG image/author | Author, Arabic metadata, real OG image |
| F30 | P2 | 2 | Datasets copy | License/filter without provenance | State generation method + license basis |
| F31 | P3 | 1 | Language state | Not persisted; always en/ltr first paint | Persist language/module; pre-paint lang/dir |
| F32 | P3 | 8 | Fonts | 3 families x 4 weights payload | Trim weights; Plex Arabic primary both scripts |

## Since Last Run
First run for this target, no earlier snapshot.
