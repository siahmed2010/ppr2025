# PPR 2025 সহায়িকা — Public Procurement Rules 2025, offline

An installable, offline app for searching Bangladesh's **Public Procurement Rules, 2025** (S.R.O. No. 388-Law/2025, Bangladesh Gazette Extraordinary, 28 September 2025) by issue.

**Open / install:** https://siahmed2010.github.io/ppr2025/

## What it does

- Search any procurement topic in English or Bangla (e.g. `TEC`, `time extension`, `বৈধতার মেয়াদ`, `RFQ limit`, `rule 51`).
- See a step-by-step guide for 24 common issues, with each step citing its rule, sub-rule or Schedule page.
- Get every rule and schedule entry that deals with the topic; tap one to read the full gazette text.
- Browse all 154 rules by chapter and part, and all 21 schedules.
- Widen the search online: BPPA site, web and e-GP portal links.

## Install on Android

1. Open the link above in **Chrome**.
2. Tap **Install app** in the green header (or Chrome menu ⋮ → *Add to Home screen* / *Install app*).
3. Open it once while online; after that it works with no internet.

## Accuracy note

The rule text was read from the gazette PDF by optical character recognition (OCR), so a word or number can occasionally be wrong. Every result shows its gazette page number — check that page before relying on a figure in an official decision. The guides summarise the rules in plain English with citations; they are not legal advice.

## Files

- `index.html` — the whole app, including all rule text and guides
- `sw.js` — service worker that caches the app for offline use
- `manifest.webmanifest`, `icons/` — install metadata and icons
- `fonts/` — Noto Sans Bengali and Noto Serif Bengali (SIL Open Font License), self-hosted so Bangla renders offline
