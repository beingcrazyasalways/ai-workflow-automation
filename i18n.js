/* AtlasI18n runtime — canonical contract for The Builder's Atlas family.
   API: window.AtlasI18n = { lang, t(key, vars), setLang(lang), apply(root?), onChange(fn) }
   Event: document CustomEvent('atlas:langchange', {detail:{lang}})
   Static: data-i18n (textContent), data-i18n-html (trusted dict HTML),
           data-i18n-attr="aria-label:key;placeholder:key;title:key;alt:key",
           data-i18n-meta="key" on <title>/meta (title textContent, meta content).
   Switcher: .lang-switch > .lang-btn[data-lang="en"|"ja"], aria-pressed synced.
   Storage: localStorage 'atlas-lang'. Canonical IDs (step/template/type/branch) stay English. */
(function(){
"use strict";
var DICT = {
en:{
"meta.title":"The Conveyor Works — AI Workflow Automation Builder | Suryansh Thakur",
"meta.description":"Workshop No. 6 of The Builder's Atlas: design AI automation workflows visually — triggers, AI steps, actions and conditions — then simulate a run and estimate time saved. Front-end simulation, no live integrations.",
"meta.ogTitle":"The Conveyor Works — AI Workflow Automation Builder",
"meta.ogDescription":"Front-end simulation: design an AI automation workflow, simulate a run, and estimate time saved. No real AI or integrations connected.",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"Toggle light and dark theme",
"common.theme":"Theme",
"common.brandAria":"The Builder's Atlas — portfolio projects",
"common.stripText":"Workshop No. 6 — a Suryansh Thakur build · Part of The Builder's Atlas",
"common.backToAtlas":"← Back to the Atlas",
"common.footerBuilt":"Built by Suryansh Thakur — front-end demo, runs entirely in your browser. Part of The Builder's Atlas.",
"common.footerPortfolio":"Portfolio — The Builder's Atlas",
"common.paletteAria":"Demo palette: signal mint accent on the Midnight Atlas base",
"common.footerNote":"Simulation demo — steps are modelled client-side, not connected to live tools.",
"header.eyebrow":"Workshop No. 6 · The Conveyor Works — AI automation",
"header.title":"AI Workflow <span class=\"grad\">Automation Builder</span>",
"header.subtitle":"Design an automation visually — trigger, AI steps, actions, conditions — then simulate a run and see how much time it could save.",
"header.simBadge":"Front-end simulation · no real AI or integrations connected",
"tpl.title":"Start from a template",
"tpl.clear":"Clear flow",
"tpl.hint":"Loading a template replaces the current flow. You can then add, remove, reorder and edit any step.",
"template.lead-autopilot.name":"Lead Follow-up Autopilot",
"template.lead-autopilot.flow":"New lead → AI qualify → CRM update → WhatsApp follow-up → Create call task",
"template.ticket-triage.name":"Support Ticket Triage",
"template.ticket-triage.flow":"New ticket → AI classify intent → AI draft reply → Assign priority → Notify agent",
"template.content-repurposing.name":"Content Repurposing",
"template.content-repurposing.flow":"Blog published → AI summarise → Generate social posts → Schedule calendar → Track engagement",
"lib.title":"Step library",
"lib.hint":"Click a step to add it to the end of your flow.",
"lib.saves":"saves ~{n} min",
"group.trigger":"Triggers",
"group.ai":"AI Steps",
"group.action":"Actions",
"group.condition":"Conditions",
"type.trigger":"Trigger",
"type.ai":"AI Step",
"type.action":"Action",
"type.condition":"Condition",
"flow.title":"Your workflow",
"flow.hint":"Reorder with ↑ ↓ · edit “min saved” per step",
"flow.emptyHtml":"Your flow is empty.<br>Add a <strong>Trigger</strong> from the step library, or load a template above.",
"flow.saves":"Saves",
"flow.minRun":"min/run",
"flow.minsAria":"Minutes saved per run",
"flow.moveUp":"Move up",
"flow.moveDown":"Move down",
"flow.remove":"Remove step",
"flow.done":"✓ done (simulated)",
"flow.branchFast":"→ Fast-track / Yes",
"flow.branchNurture":"→ Nurture / Else",
"valid.ok":"✓ Flow is valid — starts with a trigger and is ready to simulate.",
"valid.empty":"Flow is empty — add at least a trigger and one step.",
"valid.mustStart":"Flow must start with a Trigger step (currently starts with “{name}”).",
"valid.minSteps":"Flow needs at least 2 steps (a trigger plus one action).",
"valid.noTrigger":"Flow has no Trigger step.",
"valid.manyTriggers":"Flow has {n} triggers — usually one trigger per workflow is enough.",
"valid.noAction":"Add at least one AI or Action step so the workflow does something useful.",
"valid.badMins":"Step {n} (“{name}”) has an invalid minutes-saved value.",
"run.title":"Run simulation",
"run.budgetLabel":"Simulated lead budget:",
"run.fastPath":"→ would take the fast-track path",
"run.nurturePath":"→ would take the nurture path",
"run.budgetHintHtml":"The budget drives Condition steps (e.g. “If budget &gt; ₹25k”). All run results are labelled <em>(simulated)</em>.",
"run.button":"▶ Run workflow (simulation)",
"run.ready":"Ready",
"run.progress":"Step {i} of {n} — {name} (simulated)",
"run.logTitle":"Live run log",
"run.logEmpty":"No run yet — press “Run workflow” to simulate.",
"run.templateLoaded":"Template loaded: {name} — press “Run workflow” to simulate.",
"run.started":"▶ Simulation started — {n} steps, budget input {budget} (simulated)",
"run.complete":"■ Simulation complete — estimated {n} min saved on this run (simulated)",
"run.loadedSaved":"Loaded saved flow “{name}” (simulated demo data)",
"run.savedFlow":"Saved flow “{name}” to this browser (localStorage)",
"sim.trigger":"Trigger fired — new event received (simulated)",
"sim.aiQualify":"AI qualify lead — score {score}/100 (simulated)",
"sim.aiClassify":"AI classify intent — “billing question”, sentiment neutral (simulated)",
"sim.aiDraft":"AI draft reply — 3-sentence draft ready for review (simulated)",
"sim.aiSummarise":"AI summarise & tag — 42-word summary, 5 tags added (simulated)",
"sim.aiSocial":"Generated 6 social posts from the article (simulated)",
"sim.aiGeneric":"{name} — completed (simulated)",
"sim.budgetFast":"Budget {budget} > ₹25,000 → fast-track path (simulated)",
"sim.budgetNurture":"Budget {budget} ≤ ₹25,000 → nurture path (simulated)",
"sim.condYes":"Condition evaluated → “yes” path taken (simulated)",
"sim.crm":"CRM updated — contact created with score & tags (simulated)",
"sim.whatsapp":"WhatsApp follow-up sent — template “intro_v2” (simulated)",
"sim.email":"Email sent — personalised follow-up (simulated)",
"sim.task":"Task created — “Call lead within 2 hours” (simulated)",
"sim.priority":"Priority assigned — P2, routed to support queue (simulated)",
"sim.notify":"Agent notified — Priya (support) (simulated)",
"sim.calendar":"Scheduled — 6 posts added to this week’s calendar (simulated)",
"sim.engagement":"Engagement tracking on — reach & clicks will be logged (simulated)",
"sim.actionGeneric":"{name} — done (simulated)",
"est.title":"Time-saved estimator",
"est.runsPerWeek":"Runs per week",
"est.manualMinutes":"Minutes per manual run",
"est.savedWeek":"Saved / week",
"est.savedMonth":"Saved / month",
"est.hrs":"{n} hrs",
"est.perRun":"{saved} min saved / run ({pct}% of manual)",
"est.capped":"Note: step savings ({raw} min) exceed the manual time, so savings are capped at {saved} min/run.",
"est.manual":"Manual",
"est.automated":"Automated",
"est.hrsWeek":"{n} hrs/week",
"est.hint":"Estimate = sum of step “minutes saved” (capped at the manual time) × runs. Month = week × 52/12. Illustrative, not a guarantee.",
"save.title":"Save, load & export",
"save.namePlaceholder":"Flow name, e.g. My lead flow",
"save.save":"Save",
"save.load":"Load",
"save.delete":"Delete",
"save.steps":"({n} steps)",
"save.empty":"No saved flows yet — name your flow and press Save.",
"save.export":"⬇ Export flow as JSON",
"save.hint":"Saved flows live in this browser’s localStorage only.",
"save.nameAlert":"Give your flow a name first.",
"export.untitled":"Untitled workflow",
"export.note":"Front-end simulation export — no live integrations are connected.",
"explainer.title":"How this demo works (honestly)",
"explainer.realHtml":"<strong>What’s real:</strong> the visual builder, validation (a flow must start with a trigger), reordering, the time-saved maths, localStorage save/load and JSON export — all genuine front-end logic you can inspect in <code>app.js</code>.",
"explainer.simHtml":"<strong>What’s simulated:</strong> the “AI” steps and integrations. Scores, drafts and messages are generated client-side with simple deterministic rules and labelled <em>(simulated)</em>. No AI model, CRM, WhatsApp or email service is connected.",
"explainer.whyHtml":"<strong>Why build it:</strong> to show how I’d design an automation before wiring it to live tools — map the trigger, the decision points and the time saved, then connect real APIs step by step.",
"step.lead-form.name":"New lead form submitted",
"step.lead-form.desc":"Fires when a website / ad lead form is submitted",
"step.support-ticket.name":"New support ticket",
"step.support-ticket.desc":"Fires when a customer opens a support ticket",
"step.blog-post.name":"New blog post published",
"step.blog-post.desc":"Fires when a new article goes live",
"step.payment.name":"Payment received",
"step.payment.desc":"Fires when an invoice / order is paid",
"step.ai-qualify.name":"AI qualify lead",
"step.ai-qualify.desc":"Score intent, budget fit and urgency",
"step.ai-draft.name":"AI draft reply",
"step.ai-draft.desc":"Draft a first reply in your brand tone",
"step.ai-summarise.name":"AI summarise & tag",
"step.ai-summarise.desc":"Summarise content and add topic tags",
"step.ai-classify.name":"AI classify intent",
"step.ai-classify.desc":"Detect intent, sentiment and priority",
"step.ai-social.name":"Generate social posts",
"step.ai-social.desc":"Turn one article into channel-ready posts",
"step.crm-update.name":"Update CRM",
"step.crm-update.desc":"Create / update the contact record",
"step.whatsapp.name":"Send WhatsApp follow-up",
"step.whatsapp.desc":"Send a templated WhatsApp message",
"step.email.name":"Send email",
"step.email.desc":"Send a personalised email",
"step.create-task.name":"Create task",
"step.create-task.desc":"Create a follow-up task for the team",
"step.assign-priority.name":"Assign priority",
"step.assign-priority.desc":"Set priority and route to the right queue",
"step.notify-agent.name":"Notify agent",
"step.notify-agent.desc":"Alert the assigned agent",
"step.schedule-calendar.name":"Schedule calendar",
"step.schedule-calendar.desc":"Add posts / events to the calendar",
"step.social-post.name":"Post to social",
"step.social-post.desc":"Publish to social channels",
"step.track-engagement.name":"Track engagement",
"step.track-engagement.desc":"Log reach, clicks and replies",
"step.budget-check.name":"If budget > ₹25k",
"step.budget-check.desc":"Fast-track high-budget leads, nurture the rest",
"step.priority-check.name":"If priority is high",
"step.priority-check.desc":"Escalate urgent items immediately",
"step.sentiment-check.name":"If sentiment is negative",
"step.sentiment-check.desc":"Route unhappy customers to a human"
},
ja:{
"meta.title":"コンベア工房 — AIワークフロー自動化ビルダー | スーリヤンシュ・タークル",
"meta.description":"ビルダーズ・アトラスのワークショップ No. 6：トリガー、AIステップ、アクション、条件を使ってAI自動化ワークフローを視覚的に設計し、実行をシミュレーションして削減時間を見積もれます。フロントエンドのシミュレーションで、実際の連携はありません。",
"meta.ogTitle":"コンベア工房 — AIワークフロー自動化ビルダー",
"meta.ogDescription":"フロントエンドのシミュレーション：AI自動化ワークフローを設計し、実行をシミュレーションして削減時間を見積もれます。実際のAIや外部連携は接続されていません。",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"テーマを切り替える",
"common.theme":"テーマ",
"common.brandAria":"ビルダーズ・アトラス — ポートフォリオのプロジェクト",
"common.stripText":"ワークショップ No. 6 — スーリヤンシュ・タークル制作 · ビルダーズ・アトラスの一部",
"common.backToAtlas":"← アトラスへ戻る",
"common.footerBuilt":"スーリヤンシュ・タークル制作 — フロントエンドデモです。ブラウザ内だけで動作します。ビルダーズ・アトラスの一部です。",
"common.footerPortfolio":"ポートフォリオ — ビルダーズ・アトラス",
"common.paletteAria":"デモの配色：ミッドナイト・アトラスの地色にシグナルミントのアクセント",
"common.footerNote":"シミュレーションデモ — ステップはブラウザ内でモデル化されており、実際のツールには接続されていません。",
"header.eyebrow":"ワークショップ No. 6 · コンベア工房 — AI自動化",
"header.title":"AIワークフロー<span class=\"grad\">自動化ビルダー</span>",
"header.subtitle":"トリガー、AIステップ、アクション、条件で自動化を視覚的に設計し、実行をシミュレーションして、どれだけ時間を節約できるかを確認できます。",
"header.simBadge":"フロントエンドのシミュレーション · 実際のAIや外部連携は接続されていません",
"tpl.title":"テンプレートから始める",
"tpl.clear":"フローをクリア",
"tpl.hint":"テンプレートを読み込むと、現在のフローが置き換わります。その後、どのステップも追加・削除・並べ替え・編集できます。",
"template.lead-autopilot.name":"リードフォローアップ・オートパイロット",
"template.lead-autopilot.flow":"新規リード → AIで適格判定 → CRM更新 → WhatsAppでフォローアップ → 通話タスクを作成",
"template.ticket-triage.name":"サポートチケット・トリアージ",
"template.ticket-triage.flow":"新規チケット → AIで意図を分類 → AIで返信を下書き → 優先度を割り当て → 担当者に通知",
"template.content-repurposing.name":"コンテンツ再活用",
"template.content-repurposing.flow":"ブログ公開 → AIで要約 → SNS投稿を生成 → カレンダーに予約 → エンゲージメントを追跡",
"lib.title":"ステップライブラリ",
"lib.hint":"ステップをクリックすると、フローの末尾に追加されます。",
"lib.saves":"約{n}分削減",
"group.trigger":"トリガー",
"group.ai":"AIステップ",
"group.action":"アクション",
"group.condition":"条件",
"type.trigger":"トリガー",
"type.ai":"AIステップ",
"type.action":"アクション",
"type.condition":"条件",
"flow.title":"あなたのワークフロー",
"flow.hint":"↑ ↓ で並べ替え · ステップごとに「削減分数」を編集",
"flow.emptyHtml":"フローは空です。<br>ステップライブラリから<strong>トリガー</strong>を追加するか、上部のテンプレートを読み込んでください。",
"flow.saves":"削減",
"flow.minRun":"分／回",
"flow.minsAria":"1回あたりの削減分数",
"flow.moveUp":"上へ移動",
"flow.moveDown":"下へ移動",
"flow.remove":"ステップを削除",
"flow.done":"✓ 完了（シミュレーション）",
"flow.branchFast":"→ ファストトラック／はい",
"flow.branchNurture":"→ ナーチャリング／その他",
"valid.ok":"✓ フローは有効です — トリガーで始まっており、シミュレーションの準備ができています。",
"valid.empty":"フローが空です — 少なくともトリガーと1つのステップを追加してください。",
"valid.mustStart":"フローはトリガーステップで始まる必要があります（現在は「{name}」で始まっています）。",
"valid.minSteps":"フローには少なくとも2つのステップが必要です（トリガー＋アクション1つ）。",
"valid.noTrigger":"フローにトリガーステップがありません。",
"valid.manyTriggers":"フローにトリガーが{n}個あります — 通常、ワークフローごとにトリガーは1つで十分です。",
"valid.noAction":"ワークフローが役立つよう、AIステップまたはアクションステップを少なくとも1つ追加してください。",
"valid.badMins":"ステップ{n}（「{name}」）の削減分数の値が無効です。",
"run.title":"シミュレーションを実行",
"run.budgetLabel":"シミュレーション用のリード予算：",
"run.fastPath":"→ ファストトラック経路になります",
"run.nurturePath":"→ ナーチャリング経路になります",
"run.budgetHintHtml":"予算は条件ステップ（例：「予算 &gt; ₹25k の場合」）を駆動します。すべての実行結果には<em>（シミュレーション）</em>と表示されます。",
"run.button":"▶ ワークフローを実行（シミュレーション）",
"run.ready":"準備完了",
"run.progress":"ステップ {i} / {n} — {name}（シミュレーション）",
"run.logTitle":"ライブ実行ログ",
"run.logEmpty":"まだ実行されていません — 「ワークフローを実行」を押してシミュレーションしてください。",
"run.templateLoaded":"テンプレートを読み込みました：{name} — 「ワークフローを実行」を押してシミュレーションしてください。",
"run.started":"▶ シミュレーションを開始しました — {n}ステップ、予算入力 {budget}（シミュレーション）",
"run.complete":"■ シミュレーション完了 — この実行で約{n}分の削減見込みです（シミュレーション）",
"run.loadedSaved":"保存済みフロー「{name}」を読み込みました（シミュレーションデモデータ）",
"run.savedFlow":"フロー「{name}」をこのブラウザに保存しました（localStorage）",
"sim.trigger":"トリガーが発火しました — 新しいイベントを受信（シミュレーション）",
"sim.aiQualify":"AIでリードを適格判定 — スコア {score}/100（シミュレーション）",
"sim.aiClassify":"AIで意図を分類 — 「請求に関する質問」、感情は中立（シミュレーション）",
"sim.aiDraft":"AIで返信を下書き — レビュー用に3文の下書きが準備できました（シミュレーション）",
"sim.aiSummarise":"AIで要約とタグ付け — 42語の要約、タグを5件追加（シミュレーション）",
"sim.aiSocial":"記事からSNS投稿を6件生成しました（シミュレーション）",
"sim.aiGeneric":"{name} — 完了しました（シミュレーション）",
"sim.budgetFast":"予算 {budget} > ₹25,000 → ファストトラック経路（シミュレーション）",
"sim.budgetNurture":"予算 {budget} ≤ ₹25,000 → ナーチャリング経路（シミュレーション）",
"sim.condYes":"条件を評価しました → 「はい」経路を選択（シミュレーション）",
"sim.crm":"CRMを更新しました — スコアとタグ付きで連絡先を作成（シミュレーション）",
"sim.whatsapp":"WhatsAppフォローアップを送信しました — テンプレート「intro_v2」（シミュレーション）",
"sim.email":"メールを送信しました — 個別化されたフォローアップ（シミュレーション）",
"sim.task":"タスクを作成しました — 「2時間以内にリードへ電話」（シミュレーション）",
"sim.priority":"優先度を割り当てました — P2、サポートキューへルーティング（シミュレーション）",
"sim.notify":"担当者に通知しました — Priya（サポート）（シミュレーション）",
"sim.calendar":"予約しました — 今週のカレンダーに投稿を6件追加（シミュレーション）",
"sim.engagement":"エンゲージメント追跡を開始 — リーチとクリックが記録されます（シミュレーション）",
"sim.actionGeneric":"{name} — 完了しました（シミュレーション）",
"est.title":"削減時間の見積もり",
"est.runsPerWeek":"週あたりの実行回数",
"est.manualMinutes":"手作業1回あたりの分数",
"est.savedWeek":"週あたりの削減",
"est.savedMonth":"月あたりの削減",
"est.hrs":"{n}時間",
"est.perRun":"1回あたり{saved}分削減（手作業の{pct}%）",
"est.capped":"注：ステップの削減合計（{raw}分）が手作業の時間を超えるため、削減は1回あたり{saved}分に上限が設定されます。",
"est.manual":"手作業",
"est.automated":"自動化後",
"est.hrsWeek":"週{n}時間",
"est.hint":"見積もり ＝ ステップの「削減分数」の合計（手作業の時間が上限）× 実行回数。月 ＝ 週 × 52/12。目安であり、保証ではありません。",
"save.title":"保存・読み込み・エクスポート",
"save.namePlaceholder":"フロー名（例：私のリードフロー）",
"save.save":"保存",
"save.load":"読み込み",
"save.delete":"削除",
"save.steps":"（{n}ステップ）",
"save.empty":"保存済みフローはまだありません — フローに名前を付けて「保存」を押してください。",
"save.export":"⬇ フローをJSONでエクスポート",
"save.hint":"保存済みフローはこのブラウザのlocalStorageにのみ保存されます。",
"save.nameAlert":"まずフローに名前を付けてください。",
"export.untitled":"無題のワークフロー",
"export.note":"フロントエンドのシミュレーション用エクスポート — 実際の連携は接続されていません。",
"explainer.title":"このデモの仕組み（正直に）",
"explainer.realHtml":"<strong>本物の部分：</strong>ビジュアルビルダー、検証（フローはトリガーで始まる必要があります）、並べ替え、削減時間の計算、localStorageでの保存・読み込み、JSONエクスポート — すべて <code>app.js</code> で確認できる本物のフロントエンドロジックです。",
"explainer.simHtml":"<strong>シミュレーションの部分：</strong>「AI」ステップと外部連携です。スコア、下書き、メッセージはシンプルな決定論的ルールでブラウザ内に生成され、<em>（シミュレーション）</em>と表示されます。AIモデル、CRM、WhatsApp、メールサービスは接続されていません。",
"explainer.whyHtml":"<strong>作った理由：</strong>実際のツールに接続する前に自動化をどう設計するかを示すためです — トリガー、判断ポイント、削減時間を整理し、それから実際のAPIを段階的に接続します。",
"step.lead-form.name":"新規リードフォーム送信",
"step.lead-form.desc":"ウェブサイト／広告のリードフォームが送信されたときに発火",
"step.support-ticket.name":"新規サポートチケット",
"step.support-ticket.desc":"顧客がサポートチケットを開いたときに発火",
"step.blog-post.name":"新規ブログ記事公開",
"step.blog-post.desc":"新しい記事が公開されたときに発火",
"step.payment.name":"支払い受領",
"step.payment.desc":"請求書／注文の支払いが完了したときに発火",
"step.ai-qualify.name":"AIでリードを適格判定",
"step.ai-qualify.desc":"意図、予算の適合度、緊急度をスコアリング",
"step.ai-draft.name":"AIで返信を下書き",
"step.ai-draft.desc":"ブランドのトーンで最初の返信を下書き",
"step.ai-summarise.name":"AIで要約とタグ付け",
"step.ai-summarise.desc":"コンテンツを要約し、トピックタグを追加",
"step.ai-classify.name":"AIで意図を分類",
"step.ai-classify.desc":"意図、感情、優先度を検出",
"step.ai-social.name":"SNS投稿を生成",
"step.ai-social.desc":"1つの記事を各チャネル向けの投稿に変換",
"step.crm-update.name":"CRMを更新",
"step.crm-update.desc":"連絡先レコードを作成／更新",
"step.whatsapp.name":"WhatsAppフォローアップを送信",
"step.whatsapp.desc":"テンプレート化されたWhatsAppメッセージを送信",
"step.email.name":"メールを送信",
"step.email.desc":"個別化されたメールを送信",
"step.create-task.name":"タスクを作成",
"step.create-task.desc":"チーム向けのフォローアップタスクを作成",
"step.assign-priority.name":"優先度を割り当て",
"step.assign-priority.desc":"優先度を設定し、適切なキューへルーティング",
"step.notify-agent.name":"担当者に通知",
"step.notify-agent.desc":"割り当てられた担当者にアラート",
"step.schedule-calendar.name":"カレンダーに予約",
"step.schedule-calendar.desc":"投稿／イベントをカレンダーに追加",
"step.social-post.name":"SNSに投稿",
"step.social-post.desc":"SNSチャネルに公開",
"step.track-engagement.name":"エンゲージメントを追跡",
"step.track-engagement.desc":"リーチ、クリック、返信を記録",
"step.budget-check.name":"予算 > ₹25k の場合",
"step.budget-check.desc":"高予算のリードはファストトラック、その他はナーチャリング",
"step.priority-check.name":"優先度が高い場合",
"step.priority-check.desc":"緊急の項目をすぐにエスカレーション",
"step.sentiment-check.name":"感情がネガティブな場合",
"step.sentiment-check.desc":"不満のある顧客を人間の担当者へルーティング"
}
};
var LD_JA = {};
var listeners = [];
var ldEn = {};
var hasDOM = (typeof document !== 'undefined' && typeof window !== 'undefined');
function resolveLang(){
  try{
    var q = new URLSearchParams(location.search).get('lang');
    if(q==='ja'||q==='en'){ try{localStorage.setItem('atlas-lang',q);}catch(e){} return q; }
    var s = null; try{ s = localStorage.getItem('atlas-lang'); }catch(e){}
    if(s==='ja'||s==='en') return s;
    var nav = (navigator.language||'').toLowerCase();
    if(nav.indexOf('ja')===0) return 'ja';
  }catch(e){}
  return 'en';
}
var lang = 'en';
if(hasDOM){
  lang = document.documentElement.getAttribute('data-lang');
  if(lang!=='ja'&&lang!=='en') lang = resolveLang();
}
function t(key, vars){
  var d = DICT[lang]||{};
  var s = (key in d) ? d[key] : (DICT.en[key]!==undefined ? DICT.en[key] : key);
  if(vars){ s = s.replace(/\{(\w+)\}/g, function(m,n){ return vars[n]!==undefined?String(vars[n]):m; }); }
  return s;
}
function applyAttrs(el){
  var spec = el.getAttribute('data-i18n-attr'); if(!spec) return;
  spec.split(';').forEach(function(pair){
    var i = pair.indexOf(':'); if(i<0) return;
    var attr = pair.slice(0,i).trim(), key = pair.slice(i+1).trim();
    if(attr&&key) el.setAttribute(attr, t(key));
  });
}
function applyMeta(root){
  root.querySelectorAll('[data-i18n-meta]').forEach(function(el){
    var key = el.getAttribute('data-i18n-meta');
    if(el.tagName==='TITLE'){ el.textContent = t(key); }
    else { el.setAttribute('content', t(key)); }
  });
}
function applyJsonLd(){
  Object.keys(LD_JA).forEach(function(id){
    var el = document.getElementById(id); if(!el) return;
    if(!(id in ldEn)) ldEn[id] = el.textContent;
    el.textContent = (lang==='ja') ? JSON.stringify(LD_JA[id]) : ldEn[id];
  });
}
function syncSwitcher(){
  document.querySelectorAll('.lang-btn').forEach(function(b){
    var bl = b.getAttribute('data-lang');
    b.setAttribute('aria-pressed', bl===lang ? 'true' : 'false');
    b.setAttribute('aria-label', t(bl==='ja' ? 'common.langJaAria' : 'common.langEnAria'));
  });
}
function apply(root){
  if(!hasDOM) return;
  root = root || document;
  try{
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    root.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    root.querySelectorAll('[data-i18n-attr]').forEach(applyAttrs);
    applyMeta(root);
    applyJsonLd();
    syncSwitcher();
  }catch(e){ /* never leave page broken: English static HTML remains */ }
}
function captureView(){
  var focus=null;
  try{
    var ae=document.activeElement;
    if(ae && ae!==document.body){
      focus={id:ae.id||'', selStart:null, selEnd:null};
      try{ focus.selStart=ae.selectionStart; focus.selEnd=ae.selectionEnd; }catch(e){}
    }
  }catch(e){}
  return {x:window.scrollX||0, y:window.scrollY||0, focus:focus};
}
function restoreView(v){
  if(!v) return;
  var f=v.focus;
  if(f && f.id){
    var el=document.getElementById(f.id);
    if(el && document.activeElement!==el){
      try{ el.focus({preventScroll:true}); }catch(e){ try{ el.focus(); }catch(e2){} }
      try{ if(f.selStart!==null && f.selStart!==undefined && el.setSelectionRange) el.setSelectionRange(f.selStart, f.selEnd); }catch(e){}
    }
  }
  try{ window.scrollTo(v.x, v.y); }catch(e){}
  if(window.requestAnimationFrame) requestAnimationFrame(function(){ try{ window.scrollTo(v.x, v.y); }catch(e){} });
}
function setLang(next){
  if(next!=='ja'&&next!=='en') return;
  var view = hasDOM ? captureView() : null;
  lang = next;
  if(hasDOM){
    try{ localStorage.setItem('atlas-lang', lang); }catch(e){}
    try{
      var u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    }catch(e){}
    apply(document);
    var ev; try{ ev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ ev = document.createEvent('CustomEvent'); ev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    document.dispatchEvent(ev);
    var wev; try{ wev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ wev = document.createEvent('CustomEvent'); wev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    window.dispatchEvent(wev);
  }
  listeners.slice().forEach(function(fn){ try{ fn(lang); }catch(e){} });
  if(hasDOM) restoreView(view);
}
function onChange(fn){ if(typeof fn==='function') listeners.push(fn); }
if(hasDOM){
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if(b) setLang(b.getAttribute('data-lang'));
  });
  window.AtlasI18n = { get lang(){ return lang; }, t:t, setLang:setLang, apply:apply, onChange:onChange };
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', function(){ apply(document); }); }
  else { apply(document); }
}
if(typeof module!=='undefined' && module.exports){ module.exports = { DICT:DICT, LD_JA:LD_JA, t:t, setLang:setLang, getLang:function(){ return lang; } }; }
})();
