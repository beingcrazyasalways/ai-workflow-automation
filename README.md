# The Conveyor Works — AI Workflow Automation Builder

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/ai-workflow-automation/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/ai-workflow-automation?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/ai-workflow-automation/ — no install, runs in your browser.

![AI Workflow Automation Builder screenshot](docs/screenshot.webp)


**Workshop No. 6 of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)** — a visual builder for designing AI automation workflows (triggers, AI steps, actions and conditions) with a simulated run and a time-saved estimator. Built as a portfolio demo by **Suryansh Thakur** (web developer · AI automation · Delhi NCR).

**Live demo:** https://beingcrazyasalways.github.io/ai-workflow-automation/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects

## What it is

An interactive front-end demo of how an automation is designed before it's connected to real tools. You assemble a workflow from a step library, check that it's valid, simulate a run step-by-step, and estimate how much manual time it could save each week and month.

> **Honest simulation note:** this is a front-end simulation only. No real AI model, CRM, WhatsApp, email or social service is connected. "AI" results (lead scores, drafts, classifications) are generated client-side with simple deterministic rules and are labelled *(simulated)* throughout. The builder logic — validation, reordering, time-saved maths, save/load and JSON export — is real, working code.

## Features

- **Visual flow builder** — step cards connected by arrows, each with an icon, type badge (Trigger / AI Step / Action / Condition) and an editable "minutes saved per run" value. Reorder with ↑/↓ buttons or remove any step.
- **Step library** — 20 steps across four types (e.g. *New lead form submitted*, *AI qualify lead*, *Send WhatsApp follow-up*, *If budget > ₹25k*); click to add.
- **Prebuilt templates** (replace the current flow):
  1. *Lead Follow-up Autopilot* — New lead → AI qualify → CRM update → WhatsApp follow-up → Create call task
  2. *Support Ticket Triage* — New ticket → AI classify intent → AI draft reply → Assign priority → Notify agent
  3. *Content Repurposing* — Blog published → AI summarise → Generate social posts → Schedule calendar → Track engagement
- **Run simulation** — steps animate sequentially with a progress bar and a timestamped live log (e.g. `✓ AI qualify lead — score 82/100 (simulated)`). Condition steps branch visibly: a lead-budget slider decides whether "If budget > ₹25k" takes the fast-track or nurture path.
- **Time-saved estimator** — enter runs/week and minutes per manual run; savings are the sum of step savings (capped at the manual time), shown as hours saved per week/month with a Manual vs Automated bar comparison.
- **Flow validation** — a flow must start with a Trigger (plus warnings for duplicate triggers or missing action steps).
- **Save / load / export** — save named flows in `localStorage`, reload or delete them, and download any flow as JSON.

## Design — The Conveyor Works

Part of The Builder's Atlas family: a shared parent strip/footer, stamp-in title, press-down buttons and a dashed route divider, with this workshop's own motif — a conveyor-belt chain of step cards with circuit-trace connectors and signal lights (amber while a step runs, mint when done — always labelled *(simulated)*).

- **Themes:** Midnight Atlas (dark, default) + Daylight Atlas (light), toggled from the parent strip and persisted in `localStorage` (`atlas-theme`).
- **Palette (dark):** Ink Black `#0B0C0E` · Panel `#141619` · Raised `#1C1F23` · Hairline `#2A2E33` · Bone `#EDE9E1` · Ash `#9BA1A8` · Faint `#6B7178` · accent Signal Mint `#8FD0A8` (amber `#E9A13B` for warnings/focus).
- **Palette (light):** Paper `#FAF8F3` · Panel `#FFFFFF` · Raised `#F1EEE6` · Hairline `#E2DED3` · Ink `#17181A` · Slate `#5C6268` · Faint `#8A8F96` · accent Signal Mint `#3E7D57`.
- **Fonts:** Chakra Petch + IBM Plex Mono, via Google Fonts.
- Responsive from small phones to TV widths; the conveyor runs horizontally with snap on small screens. `prefers-reduced-motion` respected.

## Tech

- Vanilla HTML, CSS and JavaScript — no build step, no dependencies, no external APIs
- Google Fonts: Chakra Petch + IBM Plex Mono
- `theme-init.js` sets the theme before paint (keeps the CSP free of inline scripts)
- `app.js` keeps the core logic pure and testable (`calculateTimeSaved`, `validateFlow`, `generateSimulationSteps`, template definitions) with a Node export guard (`if (typeof module !== 'undefined') module.exports = {...}`), so the same file runs in the browser and under Node tests

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: templates, library, flow canvas, simulation, estimator |
| `style.css` | Midnight/Daylight Atlas themes, conveyor styling, responsive layout |
| `app.js` | Step library, templates, validation, simulation engine, estimator maths, UI wiring |
| `theme-init.js` | Theme init + toggle wiring (external, CSP-friendly) |
| `README.md` | This file |

---

Built by Suryansh Thakur · Simulation demo — steps are modelled client-side, not connected to live tools. · [Portfolio](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)

## Languages / 言語

English and Japanese (日本語) are supported. Use the EN / 日本語 switcher in the top strip, or open the demo with `?lang=ja` (English: `?lang=en`). The choice is remembered in your browser (`localStorage` key `atlas-lang`). Simulation results stay labelled as simulated in both languages, amounts stay in Indian rupees (₹), and flow names you type are never translated.

英語と日本語に対応しています。上部の EN / 日本語 スイッチャー、または `?lang=ja` 付きのURLで切り替えられます。選択はブラウザ（`localStorage` の `atlas-lang`）に保存されます。シミュレーション結果は両言語ともシミュレーションと明示され、金額はインドルピー（₹）のまま、入力したフロー名は翻訳されません。

## Engineering notes

- Workflows are built from a step library with stable UIDs, so reordering (`moveStep`) never breaks step identity or saved state.
- Templates load as data (`loadTemplate`), making new starter workflows a content change, not a code change.
- The time-saved estimator (`calculateTimeSaved`) models minutes saved per run × frequency, giving a defensible ROI figure per workflow.
- Step names/descriptions localise through label functions while workflow structure stays language-neutral.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
