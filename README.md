# AI Workflow Automation Builder

A visual builder for designing AI automation workflows — triggers, AI steps, actions and conditions — with a simulated run and a time-saved estimator. Built as a portfolio demo by **Suryansh Thakur** (web developer · AI automation · Delhi NCR).

**Live demo:** https://beingcrazyasalways.github.io/ai-workflow-automation/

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

## Tech

- Vanilla HTML, CSS and JavaScript — no build step, no dependencies, no external APIs
- Google Fonts: Space Grotesk + Inter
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
| `style.css` | Dark glass theme (violet → blue accent), responsive layout |
| `app.js` | Step library, templates, validation, simulation engine, estimator maths, UI wiring |
| `README.md` | This file |

---

Built by Suryansh Thakur · Simulation demo — steps are modelled client-side, not connected to live tools. · [Portfolio](https://beingcrazyasalways.github.io/Suryansh-Portfolio/)
