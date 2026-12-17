'use strict';
/* ============================================================
   AI Workflow Automation Builder — front-end simulation only.
   No real AI calls, no real integrations. Steps are modelled
   client-side with transparent, deterministic rules.
   ============================================================ */

var STEP_TYPES = {
  trigger:   { label: 'Trigger',   icon: '⚡', color: '#38bdf8' },
  ai:        { label: 'AI Step',   icon: '✦',  color: '#8b5cf6' },
  action:    { label: 'Action',    icon: '➜',  color: '#34d399' },
  condition: { label: 'Condition', icon: '◆',  color: '#fbbf24' }
};

var STEP_LIBRARY = [
  // Triggers
  { id: 'lead-form',    type: 'trigger',   name: 'New lead form submitted',    desc: 'Fires when a website / ad lead form is submitted', minutesSaved: 2 },
  { id: 'support-ticket', type: 'trigger', name: 'New support ticket',         desc: 'Fires when a customer opens a support ticket', minutesSaved: 2 },
  { id: 'blog-post',    type: 'trigger',   name: 'New blog post published',    desc: 'Fires when a new article goes live', minutesSaved: 1 },
  { id: 'payment',      type: 'trigger',   name: 'Payment received',           desc: 'Fires when an invoice / order is paid', minutesSaved: 2 },
  // AI steps
  { id: 'ai-qualify',   type: 'ai', name: 'AI qualify lead',              desc: 'Score intent, budget fit and urgency', minutesSaved: 8 },
  { id: 'ai-draft',     type: 'ai', name: 'AI draft reply',               desc: 'Draft a first reply in your brand tone', minutesSaved: 10 },
  { id: 'ai-summarise', type: 'ai', name: 'AI summarise & tag',           desc: 'Summarise content and add topic tags', minutesSaved: 9 },
  { id: 'ai-classify',  type: 'ai', name: 'AI classify intent',           desc: 'Detect intent, sentiment and priority', minutesSaved: 6 },
  { id: 'ai-social',    type: 'ai', name: 'Generate social posts',        desc: 'Turn one article into channel-ready posts', minutesSaved: 15 },
  // Actions
  { id: 'crm-update',   type: 'action', name: 'Update CRM',               desc: 'Create / update the contact record', minutesSaved: 5 },
  { id: 'whatsapp',     type: 'action', name: 'Send WhatsApp follow-up',  desc: 'Send a templated WhatsApp message', minutesSaved: 4 },
  { id: 'email',        type: 'action', name: 'Send email',               desc: 'Send a personalised email', minutesSaved: 4 },
  { id: 'create-task',  type: 'action', name: 'Create task',              desc: 'Create a follow-up task for the team', minutesSaved: 3 },
  { id: 'assign-priority', type: 'action', name: 'Assign priority',       desc: 'Set priority and route to the right queue', minutesSaved: 3 },
  { id: 'notify-agent', type: 'action', name: 'Notify agent',             desc: 'Alert the assigned agent', minutesSaved: 2 },
  { id: 'schedule-calendar', type: 'action', name: 'Schedule calendar',   desc: 'Add posts / events to the calendar', minutesSaved: 5 },
  { id: 'social-post',  type: 'action', name: 'Post to social',           desc: 'Publish to social channels', minutesSaved: 6 },
  { id: 'track-engagement', type: 'action', name: 'Track engagement',     desc: 'Log reach, clicks and replies', minutesSaved: 4 },
  // Conditions
  { id: 'budget-check', type: 'condition', name: 'If budget > ₹25k',      desc: 'Fast-track high-budget leads, nurture the rest', minutesSaved: 3 },
  { id: 'priority-check', type: 'condition', name: 'If priority is high', desc: 'Escalate urgent items immediately', minutesSaved: 2 },
  { id: 'sentiment-check', type: 'condition', name: 'If sentiment is negative', desc: 'Route unhappy customers to a human', minutesSaved: 2 }
];

var TEMPLATES = {
  'lead-autopilot': {
    id: 'lead-autopilot',
    name: 'Lead Follow-up Autopilot',
    desc: 'Qualify every new lead and follow up in minutes, not hours.',
    stepIds: ['lead-form', 'ai-qualify', 'crm-update', 'whatsapp', 'create-task']
  },
  'ticket-triage': {
    id: 'ticket-triage',
    name: 'Support Ticket Triage',
    desc: 'Classify, draft and route support tickets automatically.',
    stepIds: ['support-ticket', 'ai-classify', 'ai-draft', 'assign-priority', 'notify-agent']
  },
  'content-repurposing': {
    id: 'content-repurposing',
    name: 'Content Repurposing',
    desc: 'Turn one blog post into a week of social content.',
    stepIds: ['blog-post', 'ai-summarise', 'ai-social', 'schedule-calendar', 'track-engagement']
  }
};

var uidCounter = 0;
function nextUid() { uidCounter += 1; return 'step-' + uidCounter + '-' + Date.now().toString(36); }

function libraryById(id) {
  for (var i = 0; i < STEP_LIBRARY.length; i++) if (STEP_LIBRARY[i].id === id) return STEP_LIBRARY[i];
  return null;
}

function createStep(libId, minutesOverride) {
  var lib = libraryById(libId);
  if (!lib) return null;
  return {
    uid: nextUid(),
    libId: lib.id,
    name: lib.name,
    type: lib.type,
    desc: lib.desc,
    minutesSaved: (typeof minutesOverride === 'number' && isFinite(minutesOverride)) ? minutesOverride : lib.minutesSaved
  };
}

function loadTemplate(templateId) {
  var t = TEMPLATES[templateId];
  if (!t) return [];
  return t.stepIds.map(function (id) { return createStep(id); }).filter(Boolean);
}

function moveStep(steps, index, dir) {
  var out = steps.slice();
  var target = index + dir;
  if (index < 0 || index >= out.length || target < 0 || target >= out.length) return out;
  var tmp = out[index]; out[index] = out[target]; out[target] = tmp;
  return out;
}

/* ---------- Time-saved estimator (pure logic) ---------- */
function calculateTimeSaved(steps, runsPerWeek, manualMinutes) {
  steps = Array.isArray(steps) ? steps : [];
  runsPerWeek = Math.max(0, Number(runsPerWeek) || 0);
  manualMinutes = Math.max(0, Number(manualMinutes) || 0);

  var rawSavedPerRun = steps.reduce(function (sum, s) {
    var m = Number(s && s.minutesSaved);
    return sum + (isFinite(m) && m > 0 ? m : 0);
  }, 0);

  // You can't save more time than the manual job takes.
  var savedPerRun = Math.min(rawSavedPerRun, manualMinutes);
  var automatedMinutesPerRun = Math.max(0, manualMinutes - savedPerRun);

  var manualHoursPerWeek = (manualMinutes * runsPerWeek) / 60;
  var automatedHoursPerWeek = (automatedMinutesPerRun * runsPerWeek) / 60;
  var hoursSavedPerWeek = (savedPerRun * runsPerWeek) / 60;
  var hoursSavedPerMonth = hoursSavedPerWeek * (52 / 12);

  return {
    stepCount: steps.length,
    rawSavedPerRun: round2(rawSavedPerRun),
    savedPerRun: round2(savedPerRun),
    automatedMinutesPerRun: round2(automatedMinutesPerRun),
    manualMinutesPerRun: round2(manualMinutes),
    runsPerWeek: runsPerWeek,
    manualHoursPerWeek: round2(manualHoursPerWeek),
    automatedHoursPerWeek: round2(automatedHoursPerWeek),
    hoursSavedPerWeek: round2(hoursSavedPerWeek),
    hoursSavedPerMonth: round2(hoursSavedPerMonth),
    percentSaved: manualMinutes > 0 ? round2((savedPerRun / manualMinutes) * 100) : 0
  };
}
function round2(n) { return Math.round(n * 100) / 100; }

/* ---------- Flow validation (pure logic) ---------- */
function validateFlow(steps) {
  var errors = [], warnings = [];
  if (!Array.isArray(steps) || steps.length === 0) {
    errors.push('Flow is empty — add at least a trigger and one step.');
    return { valid: false, errors: errors, warnings: warnings };
  }
  if (steps[0].type !== 'trigger') {
    errors.push('Flow must start with a Trigger step (currently starts with “' + steps[0].name + '”).');
  }
  if (steps.length < 2) errors.push('Flow needs at least 2 steps (a trigger plus one action).');
  var triggerCount = steps.filter(function (s) { return s.type === 'trigger'; }).length;
  if (triggerCount === 0) errors.push('Flow has no Trigger step.');
  if (triggerCount > 1) warnings.push('Flow has ' + triggerCount + ' triggers — usually one trigger per workflow is enough.');
  var hasActionOrAi = steps.some(function (s) { return s.type === 'action' || s.type === 'ai'; });
  if (!hasActionOrAi) warnings.push('Add at least one AI or Action step so the workflow does something useful.');
  steps.forEach(function (s, i) {
    var m = Number(s.minutesSaved);
    if (!isFinite(m) || m < 0) errors.push('Step ' + (i + 1) + ' (“' + s.name + '”) has an invalid minutes-saved value.');
  });
  return { valid: errors.length === 0, errors: errors, warnings: warnings };
}

/* ---------- Simulation generation (pure logic, deterministic) ---------- */
function simulatedScore(seedText, budget) {
  var hash = 0;
  var s = String(seedText || '');
  for (var i = 0; i < s.length; i++) hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
  var base = 55 + (Math.abs(hash) % 30); // 55–84
  if (typeof budget === 'number' && budget > 25000) base += 8;
  return Math.min(98, base);
}

function generateSimulationSteps(steps, inputs) {
  inputs = inputs || {};
  var budget = (typeof inputs.budget === 'number' && isFinite(inputs.budget)) ? inputs.budget : 35000;
  return (steps || []).map(function (step, idx) {
    var message = '', branch = null;
    if (step.type === 'trigger') {
      message = 'Trigger fired — new event received (simulated)';
    } else if (step.type === 'ai') {
      if (/qualify/i.test(step.name)) message = 'AI qualify lead — score ' + simulatedScore(step.name, budget) + '/100 (simulated)';
      else if (/classify/i.test(step.name)) message = 'AI classify intent — “billing question”, sentiment neutral (simulated)';
      else if (/draft/i.test(step.name)) message = 'AI draft reply — 3-sentence draft ready for review (simulated)';
      else if (/summarise/i.test(step.name)) message = 'AI summarise & tag — 42-word summary, 5 tags added (simulated)';
      else if (/social/i.test(step.name)) message = 'Generated 6 social posts from the article (simulated)';
      else message = step.name + ' — completed (simulated)';
    } else if (step.type === 'condition') {
      if (/budget/i.test(step.name)) {
        var fast = budget > 25000;
        branch = fast ? 'fast-track' : 'nurture';
        message = 'Budget ₹' + budget.toLocaleString('en-IN') + ' ' + (fast ? '> ₹25,000 → fast-track path' : '≤ ₹25,000 → nurture path') + ' (simulated)';
      } else {
        branch = 'yes';
        message = 'Condition evaluated → “yes” path taken (simulated)';
      }
    } else { // action
      if (/crm/i.test(step.name)) message = 'CRM updated — contact created with score & tags (simulated)';
      else if (/whatsapp/i.test(step.name)) message = 'WhatsApp follow-up sent — template “intro_v2” (simulated)';
      else if (/email/i.test(step.name)) message = 'Email sent — personalised follow-up (simulated)';
      else if (/task/i.test(step.name)) message = 'Task created — “Call lead within 2 hours” (simulated)';
      else if (/priority/i.test(step.name)) message = 'Priority assigned — P2, routed to support queue (simulated)';
      else if (/notify/i.test(step.name)) message = 'Agent notified — Priya (support) (simulated)';
      else if (/calendar/i.test(step.name)) message = 'Scheduled — 6 posts added to this week’s calendar (simulated)';
      else if (/engagement/i.test(step.name)) message = 'Engagement tracking on — reach & clicks will be logged (simulated)';
      else message = step.name + ' — done (simulated)';
    }
    return {
      index: idx,
      uid: step.uid,
      name: step.name,
      type: step.type,
      branch: branch,
      message: message,
      durationMs: 650 + (idx % 3) * 250
    };
  });
}

/* ============================================================
   DOM app (browser only)
   ============================================================ */
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var state = {
      steps: loadTemplate('lead-autopilot'),
      running: false,
      doneUids: {},
      activeUid: null,
      activeBranch: {}
    };

    var $ = function (id) { return document.getElementById(id); };
    var flowEl = $('flow'), libraryEl = $('library'), logEl = $('log');
    var validationEl = $('validation'), progressEl = $('progressBar'), progressWrap = $('progressWrap');

    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
    function fmtINR(n) { return '₹' + Number(n).toLocaleString('en-IN'); }

    /* ----- Library ----- */
    function renderLibrary() {
      var groups = { trigger: [], ai: [], action: [], condition: [] };
      STEP_LIBRARY.forEach(function (s) { groups[s.type].push(s); });
      libraryEl.innerHTML = Object.keys(groups).map(function (type) {
        return '<div class="lib-group"><h4><span class="dot" style="background:' + STEP_TYPES[type].color + '"></span>' + STEP_TYPES[type].label + 's</h4>' +
          groups[type].map(function (s) {
            return '<button class="lib-item" data-add="' + s.id + '" type="button">' +
              '<span class="lib-icon">' + STEP_TYPES[type].icon + '</span>' +
              '<span class="lib-text"><strong>' + esc(s.name) + '</strong><small>' + esc(s.desc) + ' · saves ~' + s.minutesSaved + ' min</small></span>' +
              '<span class="lib-add">+</span></button>';
          }).join('') + '</div>';
      }).join('');
      libraryEl.querySelectorAll('[data-add]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var step = createStep(btn.getAttribute('data-add'));
          if (step) { state.steps.push(step); state.doneUids = {}; render(); }
        });
      });
    }

    /* ----- Flow ----- */
    function renderFlow() {
      if (!state.steps.length) {
        flowEl.innerHTML = '<div class="empty-flow">Your flow is empty.<br>Add a <strong>Trigger</strong> from the step library, or load a template above.</div>';
        return;
      }
      flowEl.innerHTML = state.steps.map(function (step, i) {
        var t = STEP_TYPES[step.type];
        var cls = 'step-card' + (state.activeUid === step.uid ? ' running' : '') + (state.doneUids[step.uid] ? ' done' : '');
        var branchHtml = '';
        if (step.type === 'condition') {
          var chosen = state.activeBranch[step.uid];
          branchHtml = '<div class="branches">' +
            '<span class="branch ' + (chosen === 'fast-track' || chosen === 'yes' ? 'chosen' : '') + '">→ Fast-track / Yes</span>' +
            '<span class="branch ' + (chosen === 'nurture' || chosen === 'no' ? 'chosen' : '') + '">→ Nurture / Else</span></div>';
        }
        var arrow = i < state.steps.length - 1 ? '<div class="connector"><span></span><em>▼</em></div>' : '';
        return '<article class="' + cls + '" style="--step-color:' + t.color + '">' +
          '<div class="step-top"><span class="step-icon">' + t.icon + '</span>' +
          '<div class="step-head"><h3>' + (i + 1) + '. ' + esc(step.name) + '</h3><p>' + esc(step.desc) + '</p></div>' +
          '<span class="badge" style="color:' + t.color + ';border-color:' + t.color + '55;background:' + t.color + '14">' + t.label + '</span></div>' +
          branchHtml +
          '<div class="step-controls">' +
          '<label class="mins">Saves <input type="number" min="0" max="120" step="1" value="' + step.minutesSaved + '" data-mins="' + step.uid + '" aria-label="Minutes saved per run"> min/run</label>' +
          '<span class="spacer"></span>' +
          '<button type="button" class="icon-btn" data-move="-1" data-uid="' + step.uid + '" ' + (i === 0 ? 'disabled' : '') + ' title="Move up">↑</button>' +
          '<button type="button" class="icon-btn" data-move="1" data-uid="' + step.uid + '" ' + (i === state.steps.length - 1 ? 'disabled' : '') + ' title="Move down">↓</button>' +
          '<button type="button" class="icon-btn danger" data-remove="' + step.uid + '" title="Remove step">✕</button>' +
          (state.doneUids[step.uid] ? '<span class="done-mark">✓ done (simulated)</span>' : '') +
          '</div></article>' + arrow;
      }).join('');

      flowEl.querySelectorAll('[data-mins]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          var step = state.steps.find(function (s) { return s.uid === inp.getAttribute('data-mins'); });
          if (step) { step.minutesSaved = Math.max(0, Math.min(120, Number(inp.value) || 0)); renderEstimator(); }
        });
      });
      flowEl.querySelectorAll('[data-move]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = state.steps.findIndex(function (s) { return s.uid === btn.getAttribute('data-uid'); });
          state.steps = moveStep(state.steps, idx, Number(btn.getAttribute('data-move')));
          render();
        });
      });
      flowEl.querySelectorAll('[data-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.steps = state.steps.filter(function (s) { return s.uid !== btn.getAttribute('data-remove'); });
          render();
        });
      });
    }

    /* ----- Validation + estimator ----- */
    function renderValidation() {
      var v = validateFlow(state.steps);
      var html = '';
      if (v.valid) html += '<p class="ok">✓ Flow is valid — starts with a trigger and is ready to simulate.</p>';
      v.errors.forEach(function (e) { html += '<p class="err">✕ ' + esc(e) + '</p>'; });
      v.warnings.forEach(function (w) { html += '<p class="warn">⚠ ' + esc(w) + '</p>'; });
      validationEl.innerHTML = html;
      $('runBtn').disabled = !v.valid || state.running;
      return v;
    }

    function renderEstimator() {
      var runs = Number($('runsPerWeek').value) || 0;
      var manual = Number($('manualMinutes').value) || 0;
      var r = calculateTimeSaved(state.steps, runs, manual);
      $('estSavedWeek').textContent = r.hoursSavedPerWeek + ' hrs';
      $('estSavedMonth').textContent = r.hoursSavedPerMonth + ' hrs';
      $('estPerRun').textContent = r.savedPerRun + ' min saved / run (' + r.percentSaved + '% of manual)';
      $('estCapped').textContent = r.rawSavedPerRun > r.savedPerRun
        ? 'Note: step savings (' + r.rawSavedPerRun + ' min) exceed the manual time, so savings are capped at ' + r.savedPerRun + ' min/run.'
        : '';
      var max = Math.max(r.manualHoursPerWeek, 0.01);
      $('barManual').style.width = '100%';
      $('barAuto').style.width = Math.max(2, (r.automatedHoursPerWeek / max) * 100) + '%';
      $('barManualVal').textContent = r.manualHoursPerWeek + ' hrs/week';
      $('barAutoVal').textContent = r.automatedHoursPerWeek + ' hrs/week';
    }

    function render() { renderFlow(); renderValidation(); renderEstimator(); }

    /* ----- Templates ----- */
    document.querySelectorAll('[data-template]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.steps = loadTemplate(btn.getAttribute('data-template'));
        state.doneUids = {}; state.activeUid = null; state.activeBranch = {};
        logEl.innerHTML = '<li class="log-empty">Template loaded: <strong>' + esc(TEMPLATES[btn.getAttribute('data-template')].name) + '</strong> — press “Run workflow” to simulate.</li>';
        progressEl.style.width = '0%';
        render();
      });
    });
    $('clearBtn').addEventListener('click', function () {
      state.steps = []; state.doneUids = {}; state.activeBranch = {}; render();
    });

    /* ----- Simulation ----- */
    function stamp() {
      var d = new Date();
      return d.toLocaleTimeString('en-IN', { hour12: false });
    }
    function addLog(text, cls) {
      var empty = logEl.querySelector('.log-empty'); if (empty) empty.remove();
      var li = document.createElement('li');
      li.className = cls || '';
      li.innerHTML = '<time>' + stamp() + '</time> ' + esc(text);
      logEl.appendChild(li);
      logEl.scrollTop = logEl.scrollHeight;
    }

    $('budgetSlider').addEventListener('input', function () {
      $('budgetVal').textContent = fmtINR(Number(this.value));
      $('budgetPath').textContent = Number(this.value) > 25000 ? '→ would take the fast-track path' : '→ would take the nurture path';
    });
    $('budgetSlider').dispatchEvent(new Event('input'));

    $('runBtn').addEventListener('click', function () {
      var v = validateFlow(state.steps);
      if (!v.valid || state.running) return;
      state.running = true;
      state.doneUids = {}; state.activeBranch = {};
      logEl.innerHTML = '';
      progressWrap.style.display = 'block';
      progressEl.style.width = '0%';
      renderValidation();
      var budget = Number($('budgetSlider').value) || 35000;
      var sim = generateSimulationSteps(state.steps, { budget: budget });
      addLog('▶ Simulation started — ' + sim.length + ' steps, budget input ' + fmtINR(budget) + ' (simulated)', 'log-start');
      var i = 0;
      function next() {
        if (i >= sim.length) {
          state.activeUid = null; state.running = false;
          progressEl.style.width = '100%';
          var r = calculateTimeSaved(state.steps, Number($('runsPerWeek').value) || 0, Number($('manualMinutes').value) || 0);
          addLog('■ Simulation complete — estimated ' + r.savedPerRun + ' min saved on this run (simulated)', 'log-end');
          render(); return;
        }
        var s = sim[i];
        state.activeUid = s.uid;
        renderFlow();
        setTimeout(function () {
          state.doneUids[s.uid] = true;
          if (s.branch) state.activeBranch[s.uid] = s.branch;
          addLog('✓ ' + s.message, s.branch ? 'log-branch' : '');
          progressEl.style.width = Math.round(((i + 1) / sim.length) * 100) + '%';
          $('progressLabel').textContent = 'Step ' + (i + 1) + ' of ' + sim.length + ' — ' + s.name + ' (simulated)';
          i += 1;
          renderFlow();
          setTimeout(next, 180);
        }, s.durationMs);
      }
      next();
    });

    /* ----- Estimator inputs ----- */
    ['runsPerWeek', 'manualMinutes'].forEach(function (id) {
      $(id).addEventListener('input', renderEstimator);
    });

    /* ----- Save / load / export ----- */
    var LS_KEY = 'ai-workflow-automation-flows';
    function readSaved() { try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (e) { return {}; } }
    function writeSaved(obj) { try { localStorage.setItem(LS_KEY, JSON.stringify(obj)); } catch (e) {} }

    function renderSaved() {
      var saved = readSaved();
      var names = Object.keys(saved);
      $('savedList').innerHTML = names.length ? names.map(function (name) {
        return '<li><span>' + esc(name) + ' <small>(' + saved[name].steps.length + ' steps)</small></span>' +
          '<span><button type="button" class="mini" data-load="' + esc(name) + '">Load</button> ' +
          '<button type="button" class="mini danger" data-del="' + esc(name) + '">Delete</button></span></li>';
      }).join('') : '<li class="log-empty">No saved flows yet — name your flow and press Save.</li>';
      $('savedList').querySelectorAll('[data-load]').forEach(function (b) {
        b.addEventListener('click', function () {
          var data = readSaved()[b.getAttribute('data-load')];
          if (!data) return;
          state.steps = data.steps.map(function (s) {
            var step = createStep(s.libId, s.minutesSaved);
            if (step) { step.name = s.name; step.desc = s.desc || step.desc; }
            return step;
          }).filter(Boolean);
          state.doneUids = {}; render();
          addLog('Loaded saved flow “' + b.getAttribute('data-load') + '” (simulated demo data)', '');
        });
      });
      $('savedList').querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var saved2 = readSaved(); delete saved2[b.getAttribute('data-del')]; writeSaved(saved2); renderSaved();
        });
      });
    }

    $('saveBtn').addEventListener('click', function () {
      var name = $('flowName').value.trim();
      if (!name) { alert('Give your flow a name first.'); return; }
      var saved = readSaved();
      saved[name] = { savedAt: new Date().toISOString(), steps: state.steps.map(function (s) { return { libId: s.libId, name: s.name, type: s.type, desc: s.desc, minutesSaved: s.minutesSaved }; }) };
      writeSaved(saved); renderSaved();
      addLog('Saved flow “' + name + '” to this browser (localStorage)', '');
    });

    $('exportBtn').addEventListener('click', function () {
      var payload = {
        name: $('flowName').value.trim() || 'Untitled workflow',
        exportedAt: new Date().toISOString(),
        note: 'Front-end simulation export — no live integrations are connected.',
        steps: state.steps.map(function (s, i) { return { order: i + 1, libId: s.libId, name: s.name, type: s.type, minutesSavedPerRun: s.minutesSaved }; }),
        estimate: calculateTimeSaved(state.steps, Number($('runsPerWeek').value) || 0, Number($('manualMinutes').value) || 0)
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ai-workflow.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    });

    renderLibrary();
    renderSaved();
    render();
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    STEP_TYPES: STEP_TYPES,
    STEP_LIBRARY: STEP_LIBRARY,
    TEMPLATES: TEMPLATES,
    createStep: createStep,
    loadTemplate: loadTemplate,
    moveStep: moveStep,
    calculateTimeSaved: calculateTimeSaved,
    validateFlow: validateFlow,
    generateSimulationSteps: generateSimulationSteps,
    simulatedScore: simulatedScore
  };
}
