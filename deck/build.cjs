// Team 41 deck for the BCEC x HBSA Bain case (Luma Beauty).
// Usage: node deck/build.cjs [out.pptx]   then   ./deck/render.sh (Keynote export to PDF and PNGs)
// All dollar figures come from model/budget.py. Change the model first, then the slide.
// Anonymous submission: no names anywhere, author metadata is "Team 41".
const pptxgen = require("pptxgenjs");

const OUT = process.argv[2] || __dirname + "/../out/Team 41 - Luma.pptx";
const BG = "FAF8F5", INK = "1E1B1C", BERRY = "8E2C48";
const H = "Newsreader", B = "Inter";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.title = "Team 41";
pres.author = "Team 41";
pres.company = "";
pres.subject = "Luma Beauty case";
pres.theme = { headFontFace: H, bodyFontFace: B };

const L = 0.6, CW = 12.13, W = 13.333;
const ink = { color: INK };
const muted = { color: INK, transparency: 30 };
const faint = { color: INK, transparency: 55 };
const berry = { color: BERRY };

pres.defineSlideMaster({
  title: "BASE",
  background: { color: BG },
  objects: [
    { text: { text: "Team 41", options: { x: L, y: 7.08, w: 2, h: 0.25, fontFace: B, fontSize: 9, color: INK, transparency: 55, margin: 0 } } },
  ],
  slideNumber: { x: 12.33, y: 7.08, w: 0.4, h: 0.25, fontFace: B, fontSize: 9, color: "8A8687", align: "right" },
});

let n = 0;
function slide() {
  n += 1;
  return pres.addSlide({ masterName: "BASE" });
}
function title(s, text, o = {}) {
  s.addText(text, { x: L, y: 0.38, w: CW, h: 0.95, fontFace: H, fontSize: 25, ...ink, valign: "top", margin: 0, lineSpacingMultiple: 0.95, ...o });
}
function txt(s, text, o) {
  s.addText(text, { fontFace: B, fontSize: 12, ...ink, margin: 0, valign: "top", lineSpacingMultiple: 1.05, ...o });
}
function rule(s, x, y, w, o = {}) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: INK, transparency: 80, width: 0.75, ...o } });
}
function source(s, text) {
  txt(s, text, { x: L + 1.2, y: 7.08, w: 10.4, h: 0.3, fontSize: 8, ...faint });
}
const b = (t, o = {}) => ({ text: t, options: { bold: true, ...o } });
const p = (t, o = {}) => ({ text: t, options: o });
const br = (t, o = {}) => ({ text: t, options: { breakLine: true, ...o } });

// Table helper: rows of strings or {text, options}. First row is the header.
function table(s, rows, o) {
  const { header = true, fontSize = 10.5, colW, ...rest } = o;
  const data = rows.map((r, i) => r.map((c, j) => {
    const cell = typeof c === "string" ? { text: c } : c;
    const isHead = header && i === 0;
    return {
      text: cell.text,
      options: {
        fontFace: B, fontSize: isHead ? fontSize - 1 : fontSize, color: INK,
        bold: isHead || (j === 0 && !!o.boldFirst),
        transparency: isHead ? 35 : 0,
        valign: "middle", margin: [3, 6, 3, 6],
        border: [{ type: "none" }, { type: "none" }, { pt: 0.5, color: "D9D5D2" }, { type: "none" }],
        ...cell.options,
      },
    };
  }));
  s.addTable(data, { colW, ...rest });
}

// ---------------------------------------------------------------- Title
{
  const s = slide();
  txt(s, "Team 41", { x: L, y: 0.6, w: 4, h: 0.4, fontSize: 14, ...berry, bold: true });
  s.addText([br("From report factory"), p("to customer truth desk", { italic: true, color: BERRY })],
    { x: L, y: 2.1, w: 11.5, h: 2.0, fontFace: H, fontSize: 54, ...ink, margin: 0, lineSpacingMultiple: 0.95, valign: "top" });
  txt(s, "How Luma Beauty should generate, interpret and act on customer intelligence in the age of AI",
    { x: L, y: 4.35, w: 11.8, h: 0.5, fontSize: 17, ...muted });
  rule(s, L, 5.3, 1.2, { color: BERRY, transparency: 0, width: 1.5 });
  txt(s, "BCEC x HBSA Bain & Company Case Competition  ·  November 2026", { x: L, y: 5.5, w: 10, h: 0.4, fontSize: 12, ...faint });
}

// ---------------------------------------------------------------- 1. Point of view
{
  const s = slide();
  title(s, [p("The insights team should become Luma’s "), p("customer truth desk", { italic: true, color: BERRY }), p(": AI does the volume, the team owns the judgment")]);
  const cols = [
    ["From studies to always-on signals",
      "Glow Drops missed forecast by 60% on a 9-month-old concept test. Synthetic respondents learn from the past, so they would have repeated that stale answer. Freshness comes from live signals and fast checks with real customers."],
    ["From reports to decisions",
      "Leaders already go around the team for AI answers. An insight lead sits in every launch and pricing decision, with answers in 48 hours for routine questions."],
    ["From renting research to owning customers",
      "Don’t simulate the customers AI gets wrong. Recruit them. Luma Circle, a consented panel of real customers balanced by skin tone and age, answers in 48 hours."],
  ];
  const w = 3.75, gap = (CW - 3 * w) / 2;
  cols.forEach(([h, t], i) => {
    const x = L + i * (w + gap);
    rule(s, x, 1.75, w, { color: BERRY, transparency: 0, width: 1.5 });
    txt(s, h, { x, y: 1.9, w, h: 0.75, fontFace: H, fontSize: 19 });
    txt(s, t, { x, y: 2.7, w, h: 1.6, fontSize: 12.5, ...muted });
  });
  // Rule and the do-nots
  s.addShape(pres.shapes.RECTANGLE, { x: L, y: 4.55, w: CW, h: 1.05, fill: { color: BERRY }, line: { type: "none" } });
  s.addText([b("Our rule: calibrate before you cut.  ", { fontFace: H, fontSize: 18 }),
    p("Every method, AI, agency or human, logs its predictions on a Forecast Ledger and is scored against real launch results. Only proven methods answer.", { fontSize: 13 })],
    { x: L + 0.3, y: 4.6, w: CW - 0.6, h: 0.95, fontFace: B, color: BG, margin: 0, valign: "middle" });
  txt(s, [b("What we will not do  "),
    p("Build proprietary AI in year one.   Let synthetic respondents decide anything for Gen Z, deeper skin tones or premium pricing.   Treat the 40% as year-one cash instead of a month-12 run-rate.")],
    { x: L, y: 5.85, w: CW, h: 0.7, fontSize: 12, ...muted });
}

// ---------------------------------------------------------------- 2. CFO: the real math
{
  const s = slide();
  title(s, "With no layoffs, the 40% target is really a 54% cut to everything except people, and most of it lands on agencies");
  const R = (a, t, c, o = {}) => [{ text: a, options: o }, { text: t, options: { align: "right", ...o } }, { text: c, options: { align: "right", ...o } }];
  table(s, [
    ["Insights budget, $M per year", { text: "Today", options: { align: "right" } }, { text: "Month 12", options: { align: "right" } }],
    R("Insights team, 24 people (no layoffs)", "4.1", "4.1"),
    R("Agencies: qual, brand tracker, surveys and tests", "9.4", "3.0", { bold: true, color: BERRY }),
    R("Luma Circle: owned, consented customer panel", "0", "0.4"),
    R("AI platform, review analytics, trend signals, repository", "0", "1.0"),
    R("Syndicated sales, panel and social data", "1.6", "0.6"),
    R("Data-science partner, privacy reviews, training", "0", "0.4"),
    R("Incentives, travel, other", "0.9", "0.1"),
    R("Total", "16.0", "9.6", { bold: true }),
  ], { x: L, y: 1.75, w: 6.6, colW: [4.4, 1.1, 1.1], fontSize: 11, rowH: 0.34 });
  txt(s, "Our assumptions (the brief gives only the $16M total)", { x: L, y: 5.02, w: 6.6, h: 0.3, fontSize: 11, bold: true, ...berry });
  table(s, [
    ["The $16M includes the team’s pay: 24 people at ~$170k loaded", "~$120k average base for insights managers, benefits ~30% of pay"],
    ["Qual: ~50 projects at ~$90k. Tracker $2.4M. Surveys and tests $2.5M", "Multi-market studies with video. Single small studies run $20k to $80k"],
    ["Contracts renew at months 3, 6 and 10", "Brief says all three renew within 12 months. We spread them"],
  ], { x: L, y: 5.3, w: 6.6, colW: [3.5, 3.1], fontSize: 9, rowH: 0.33, header: false, boldFirst: true });

  const x = 7.75, w = CW + L - x;
  const points = [
    ["40% of the budget is 54% of what can move.", "24 people cost about $4.1M and are protected, so $11.9M must fall to $5.5M."],
    ["Agencies fall 68%, from $9.4M to $3.0M.", "Possible because all three contracts renew this year. Mostly volume: 50 qual projects become 18 human-led plus AI-moderated waves, and the tracker shrinks. The 30% discount (one agency’s claim) applies only to AI-moderated work. Luma Circle replaces bought hard-to-reach samples."],
    ["The new model is not free: $1.8M a year of new lines.", "Luma Circle, the AI platform, review analytics, trend signals, the repository, a data-science partner, privacy reviews and training all sit inside the $9.6M."],
  ];
  points.forEach(([h, t], i) => {
    const y = 1.75 + i * 1.45;
    txt(s, h, { x, y, w, h: 0.35, fontSize: 13.5, bold: true, ...(i === 1 ? berry : ink) });
    txt(s, t, { x, y: y + 0.38, w, h: 1.0, fontSize: 11.5, ...muted });
  });
  source(s, "Sources: Salary.com, Consumer Insights Manager (2025). BLS Employer Costs for Employee Compensation (Dec 2025). Drive Research and AQR qual pricing guides.");
}

// ---------------------------------------------------------------- 3. CFO: when savings arrive + hidden costs
{
  const s = slide();
  title(s, "Savings are real but back-loaded: a $9.6M run-rate by month 12, while year-one cash falls only 19%");
  const vals = [["Today", 16.0], ["Q1", 14.0], ["Q2", 12.0], ["Q3", 10.4], ["Q4", 9.6]];
  const base = 5.0, top = 2.35, bw = 0.78, step = 1.22;
  vals.forEach(([lab, v], i) => {
    const x = L + 0.2 + i * step, h = (base - top) * v / 16;
    const last = i === vals.length - 1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: base - h, w: bw, h, fill: last ? { color: BERRY } : { color: INK, transparency: 75 }, line: { type: "none" } });
    txt(s, "$" + v.toFixed(1) + "M", { x: x - 0.2, y: base - h - 0.32, w: bw + 0.4, h: 0.28, fontSize: 11.5, align: "center", bold: last, ...(last ? berry : ink) });
    txt(s, lab, { x: x - 0.2, y: base + 0.08, w: bw + 0.4, h: 0.25, fontSize: 11, align: "center", ...faint });
  });
  rule(s, L + 0.05, base, 6.1);
  txt(s, "Annualized run-rate by quarter, $M", { x: L, y: 1.55, w: 6, h: 0.3, fontSize: 11, bold: true, ...muted });
  [["Volume cuts", 1], ["Renewal 1 terms", 2], ["Renewal 2 terms", 3], ["Renewal 3 terms", 4]].forEach(([t, q]) => {
    const x = L + 0.2 + q * step;
    txt(s, t, { x: x - 0.2, y: base + 0.32, w: bw + 0.4, h: 0.25, fontSize: 9, align: "center", ...berry });
  });
  txt(s, [
    br("Assumption: agency contracts fix rates, not volumes, so Q1 savings need no renewal. If there are volume minimums, they wait a quarter and year-one cash rises ~$0.65M. Renewals at months 3, 6 and 10.", { paraSpaceAfter: 4 }),
    p("Year-one cash: $11.5M of running spend plus $1.5M one-time = $13.0M, 19% below today."),
  ], { x: L, y: 5.75, w: 6.3, h: 0.85, fontSize: 9.5, ...faint });

  const x = 7.4, w = CW + L - x;
  txt(s, "Costs that never show up in a tool price", { x, y: 1.6, w, h: 0.35, fontSize: 13.5, bold: true });
  table(s, [
    ["One-time, year one", { text: "$M", options: { align: "right" } }],
    ["Pull agency and researcher archives into one repository, check consent", { text: "0.6", options: { align: "right" } }],
    ["Legal and security reviews, DPIAs, counsel for three renewals", { text: "0.3", options: { align: "right" } }],
    ["Parallel runs: AI and humans on the same 8 studies", { text: "0.4", options: { align: "right" } }],
    ["Training all 24, change management", { text: "0.2", options: { align: "right" } }],
    [{ text: "Total", options: { bold: true } }, { text: "1.5", options: { align: "right", bold: true } }],
  ], { x, y: 2.0, w, colW: [w - 0.7, 0.7], fontSize: 10.5, rowH: 0.36 });
  txt(s, "What we ask the CFO", { x, y: 4.4, w, h: 0.35, fontSize: 13.5, bold: true, ...berry });
  txt(s, [
    br("1.  Hold us to the month-12 run-rate, not year-one cash."),
    br("2.  Fund the $1.5M one-time cost out of year-one savings."),
    p("3.  Quarterly checkpoints. The safest levers go first: studies with no decision owner, review analysis in house. Cutting real-sample tests comes last."),
  ], { x, y: 4.78, w, h: 1.6, fontSize: 11.5, ...muted, paraSpaceAfter: 4 });
}

// ---------------------------------------------------------------- 4. What is at risk beyond dollars
{
  const s = slide();
  title(s, "Cut too deep, too fast, and Luma saves $6.4M a year while putting far more than that at risk");
  txt(s, "~$17M", { x: L, y: 1.65, w: 3.6, h: 1.1, fontFace: H, fontSize: 64, ...berry });
  txt(s, "Gross profit lost to one more Glow Drops: a 60% miss on an assumed $40M forecast is $24M of sales. That is 2.6 times the annual saving.",
    { x: L, y: 2.85, w: 3.4, h: 1.2, fontSize: 12.5, ...muted });
  txt(s, "Pilot evidence: AI was right where Luma already knows the answer, and wrong where its growth is.",
    { x: L, y: 4.35, w: 3.4, h: 1.0, fontSize: 12.5, bold: true });

  const items = [
    ["The customers Luma most needs", "Synthetic respondents matched 9 of 12 concepts but missed Gen Z, over-predicted premium and failed on deeper skin tones. A shade miss is a public brand failure, not a quiet forecast error."],
    ["The why behind beauty", "AI interviewers rarely probed past the first answer and missed confidence and self-expression. Marketing loved the AI personas. The qual team found them generic."],
    ["Luma’s own memory", "The best interviews and field notes sit with agencies and on personal drives. Drop an agency before a data-return clause and years of research leave with it."],
    ["Legal exposure", "Skin and hair data falls under GDPR and state privacy laws, with fines up to 4% of global revenue (a $72M ceiling). Managers already paste customer comments into free chatbots."],
    ["Trust in insights", "Some AI themes could not be traced to any real comment. Act on one and Luma builds a product for customers who do not exist."],
    ["The team", "Leaders already bypass it. A deep cut with no new role leaves 24 strong researchers in a team nobody calls, and the best leave first."],
  ];
  const x0 = 4.55, w = 3.95, gx = 0.15, h = 1.6;
  items.forEach(([hd, t], i) => {
    const x = x0 + (i % 2) * (w + gx), y = 1.65 + Math.floor(i / 2) * (h + 0.08);
    rule(s, x, y, w);
    txt(s, hd, { x, y: y + 0.1, w, h: 0.3, fontSize: 12.5, bold: true });
    txt(s, t, { x, y: y + 0.42, w, h: h - 0.45, fontSize: 10.5, ...muted });
  });
  source(s, "Assumptions: $40M first-year forecast (~2% of revenue), ~70% gross margin (Estée Lauder: 74% in FY2025). Breakeven is a ~$15M forecast. GDPR Art. 83(5).");
}

// ---------------------------------------------------------------- 5. Sourcing map
{
  const s = slide();
  title(s, [p("Sourcing: buy the commodity, partner for the craft, own the customers, the data and the judgment, and "), p("build last", { italic: true, color: BERRY })]);
  const tag = (t) => ({ text: t, options: { bold: true, color: BERRY } });
  table(s, [
    ["Capability", "How Luma gets it", "Why", "First 90 days"],
    ["Survey fielding, synthetic screening, AI interviews", tag("BUY one platform, ~30 seats"), "Commodity that vendors improve faster than Luma could. One platform for researchers, not per-seat sprawl across the business.", "Non-customer and anonymized data only"],
    ["Review and support-ticket analysis", tag("BUY, with source tracing"), "Four weeks becomes two hours. Only tools that link every theme to real comments qualify.", "Public reviews first"],
    ["Social and retail trend signals", tag("BUY data feeds"), "The Glow Drops shift was visible in social conversations. Luma was not listening.", "Public data, cleared fastest"],
    ["Deep qual, ethnography, inclusive recruiting, shade studies", tag("PARTNER: 2 agencies on new terms"), "Emotion and identity need skilled humans. Deeper-tone and Gen Z panels need recruiting reach Luma lacks.", "Renewal 1 at month 3"],
    ["Research repository of every past study", tag("OWN the data"), "Configured from bought software. Grounds every AI tool in Luma’s customers and ends agency lock-in.", "Inventory, data-return clauses"],
    ["Real customers on demand", tag("OWN: Luma Circle panel"), "AI fails on Gen Z and deeper tones, so ask them. Explicit opt-in gives legal a clean basis. Incentives paid partly in product.", "Privacy review, then 2,000 invited by day 90"],
    ["Calibration and the Forecast Ledger", tag("OWN, insights team"), "Deciding what to trust cannot be outsourced to whoever sells the tool.", "Ledger live by day 90"],
    ["Early-warning trend engine (innovation team idea)", tag("BUILD LATER, month 9+"), "Needs the repository, legal approval and engineers Luma does not have yet.", "Backtest only"],
    ["Free public chatbots with customer data", tag("STOP"), "Unreviewed GDPR exposure on skin and hair data.", "Approved sandbox by day 30"],
  ], { x: L, y: 1.5, w: CW, colW: [2.9, 2.55, 4.68, 2.0], fontSize: 9.5, rowH: 0.5, boldFirst: true });
  source(s, "Skills: train all 24, borrow one analyst from the central data team, and retain a data-science partner instead of hiring (external hiring is limited).");
}

// ---------------------------------------------------------------- 6. Renewals + innovation team
{
  const s = slide();
  title(s, "Use the three agency renewals as leverage, and make the innovation team prove its idea on Glow Drops first");
  const w1 = 6.6;
  txt(s, "Before each renewal: a bake-off", { x: L, y: 1.6, w: w1, h: 0.35, fontSize: 14, bold: true });
  txt(s, "Every agency runs its AI method on the same closed study with a known outcome. We score it against what actually happened, segment by segment. Keep two of three: one AI-forward agency for scaled AI-moderated waves and the tracker, one craft agency for deep human qual and inclusive recruiting.",
    { x: L, y: 1.98, w: w1, h: 1.25, fontSize: 11.5, ...muted });
  txt(s, "Terms in every new contract", { x: L, y: 3.35, w: w1, h: 0.35, fontSize: 14, bold: true });
  const terms = [
    ["Data ownership", "Raw recordings, transcripts and data delivered to Luma’s repository within 30 days."],
    ["AI disclosure", "Every deliverable states what AI did and what a human checked."],
    ["Validation evidence", "Accuracy by segment, including Gen Z and deeper skin tones."],
    ["Privacy", "No training vendor models on Luma data. EU processing terms for voices and faces."],
    ["Price", "AI-moderated work at least 30% cheaper, the agency’s own claim."],
  ];
  terms.forEach(([k, v], i) => {
    const y = 3.75 + i * 0.5;
    rule(s, L, y, w1);
    txt(s, k, { x: L, y: y + 0.08, w: 1.8, h: 0.4, fontSize: 11, bold: true, ...berry });
    txt(s, v, { x: L + 1.85, y: y + 0.08, w: w1 - 1.85, h: 0.4, fontSize: 11, ...muted });
  });

  const x = 7.65, w = CW + L - x;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.6, w, h: 4.9, fill: { color: INK, transparency: 95 }, line: { type: "none" } });
  const ix = x + 0.3, iw = w - 0.6;
  txt(s, "The innovation team’s idea, tested first", { x: ix, y: 1.8, w: iw, h: 0.35, fontSize: 14, bold: true });
  txt(s, "“Would it have caught the ingredient shift before Glow Drops launched?”", { x: ix, y: 2.25, w: iw, h: 0.8, fontFace: H, fontSize: 17, italic: true, ...berry });
  txt(s, [
    br("Backtest on the last 18 months of public social and retail data.", { bold: true }),
    br("Pass: it flags the shift 3+ months before launch. Build with a partner from month 9, capped at the $0.5M already in the signal and partner lines. More needs its own case. Fail: keep buying signals.", { paraSpaceAfter: 8 }),
    br("Who owns it", { bold: true }),
    br("Insights owns the questions and what is trusted. Innovation prototypes. The central data team and a partner maintain it. No owner, no build.", { paraSpaceAfter: 8 }),
    br("Glow Drops, replayed under our plan", { bold: true, color: BERRY }),
    p("The weekly signal brief flags the ingredient shift. A 2-week retest with real customers and a Gen Z boost runs before launch, not 9 months before."),
  ], { x: ix, y: 3.1, w: iw, h: 3.3, fontSize: 11, ...muted, paraSpaceAfter: 3 });
}

// ---------------------------------------------------------------- 7. Where AI can answer (2x2)
{
  const s = slide();
  title(s, [p("Calibrate before you cut: AI answers only where customers are stable and well represented, and "), p("every pilot miss fell outside that box", { italic: true, color: BERRY })]);
  // axes
  const gx = L + 0.85, gy = 1.95, qw = 3.4, qh = 2.25, gap = 0.08;
  txt(s, "Well represented in AI data", { x: L - 0.05, y: gy + 0.1, w: 0.85, h: 0.6, fontSize: 9, ...faint });
  txt(s, "Poorly represented", { x: L - 0.05, y: gy + qh + gap + 0.1, w: 0.85, h: 0.6, fontSize: 9, ...faint });
  txt(s, "Stable customers", { x: gx, y: gy - 0.3, w: qw, h: 0.25, fontSize: 9, ...faint });
  txt(s, "Fast-changing customers", { x: gx + qw + gap, y: gy - 0.3, w: qw, h: 0.25, fontSize: 9, ...faint });
  const quads = [
    [0, 0, "AI answers", "Mainstream concept screening, copy and claim tests, review themes. Every theme must link to real quotes, so untraceable themes are refused.", "Pilot: 9 of 12 is 75%, under our 85% bar. AI shortlists, real samples decide", true],
    [1, 0, "AI spots, humans confirm", "Ingredient and routine trends. Live signals flag weekly, real customers confirm in 2 weeks. No synthetic respondents here.", "Glow Drops: the shift an indie brand caught first", false],
    [0, 1, "Real customers measure", "Shade range, deeper skin tones, premium price points. Luma Circle answers in 48 hours, with 10-point Monk scale quotas.", "Pilot: failed on deeper tones, over-predicted premium", false],
    [1, 1, "Humans lead", "Gen Z, identity, confidence, self-expression. Human qual with Gen Z creators from Luma Circle. AI only transcribes and sorts.", "Pilot: missed Gen Z and the emotional topics", false],
  ];
  quads.forEach(([cx, cy, head, body, pilot, ok]) => {
    const x = gx + cx * (qw + gap), y = gy + cy * (qh + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: qw, h: qh, fill: ok ? { color: BERRY, transparency: 86 } : { color: INK, transparency: 95 }, line: { type: "none" } });
    txt(s, head, { x: x + 0.2, y: y + 0.15, w: qw - 0.4, h: 0.4, fontFace: H, fontSize: 17, ...(ok ? berry : ink) });
    txt(s, body, { x: x + 0.2, y: y + 0.6, w: qw - 0.4, h: 1.0, fontSize: 10.5, ...muted });
    txt(s, pilot, { x: x + 0.2, y: y + qh - 0.45, w: qw - 0.4, h: 0.3, fontSize: 9.5, bold: true, ...(ok ? berry : ink) });
  });

  const x = 8.75, w = CW + L - x;
  txt(s, "Why AI breaks outside the box", { x, y: 1.75, w, h: 0.35, fontSize: 13.5, bold: true });
  txt(s, [
    br("Stale by construction. ", { bold: true, color: INK }),
    br("Synthetic respondents learn from past text. They cannot see a shift that has not been written about yet.", { paraSpaceAfter: 6 }),
    br("Pulled to the average. ", { bold: true, color: INK }),
    p("Research on synthetic samples finds they flatten minority groups toward the mean. That is exactly where the pilot missed."),
  ], { x, y: 2.15, w, h: 2.0, fontSize: 10.5, ...muted, paraSpaceAfter: 2 });
  rule(s, x, 4.25, w);
  txt(s, "How a method earns a license to answer", { x, y: 4.35, w, h: 0.3, fontSize: 12, bold: true, ...berry });
  txt(s, [
    br("1.  Parallel run against real customers on 3+ studies"),
    br("2.  85% agreement inside every priority segment, scored on the Forecast Ledger"),
    br("3.  Every output traces to real data. No source, no use"),
    p("4.  Re-test every 6 months"),
  ], { x, y: 4.7, w, h: 1.2, fontSize: 10.5, ...muted, paraSpaceAfter: 2 });
  txt(s, "The pilot’s 75% came from tools with no Luma data. Bain saw ~90% once synthetic customers were built on internal data. The repository comes before the cuts.",
    { x, y: 5.95, w, h: 0.75, fontSize: 9.5, ...faint });
  source(s, "Bain, “Synthetic Customers Earn Their Stripes.” Li, Li and Qiu (2025); Kim et al. (2025) on silicon samples. Monk Skin Tone Scale, Google Research.");
}

// ---------------------------------------------------------------- 8. First 90 days
{
  const s = slide();
  title(s, "First 90 days: stop the leaks, prove the methods, and use the first renewal");
  const cols = [
    ["Days 1–30", "Govern", [
      "AI use policy and an approved enterprise sandbox. Customer data blocked from public tools",
      "Fast-lane legal review for 3 tools on public or anonymized data",
      "Pause studies with no named decision and owner",
      "Luma Circle: consent flow and privacy review with legal. Skin tone can reveal ethnic origin, so explicit opt-in",
      "Name an insight lead for each category’s launch decisions",
    ]],
    ["Days 31–60", "Prove", [
      "Review analysis live on the 50,000 reviews and tickets, with source tracing",
      "Trend signals live. First weekly signal brief to category leads",
      "Parallel runs on 2 live concept tests with boosted Gen Z and deeper-tone samples",
      "Agency bake-off on a closed study",
      "Training wave 1 for all 24",
    ]],
    ["Days 61–90", "Commit", [
      "Renewal 1 signed on the new terms",
      "Forecast Ledger live: every concept test logs its prediction",
      "First 2,000 Luma Circle members invited, US first, skin tone and age quotas",
      "Innovation team backtest on Glow Drops",
      "Platform chosen. Privacy impact assessment for customer-level data starts",
      "CFO checkpoint at a $14.0M run-rate",
    ]],
  ];
  const w = 3.75, gap = (CW - 3 * w) / 2;
  cols.forEach(([when, word, items], i) => {
    const x = L + i * (w + gap);
    txt(s, [p(when + "  ", { color: INK, transparency: 45 }), p(word, { bold: true, color: BERRY })], { x, y: 1.6, w, h: 0.4, fontSize: 15 });
    rule(s, x, 2.05, w, { color: BERRY, transparency: 0, width: 1.5 });
    txt(s, items.map((t, j) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < items.length - 1 } })),
      { x, y: 2.2, w, h: 3.2, fontSize: 11.5, ...muted, paraSpaceAfter: 6 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: L, y: 5.65, w: CW, h: 0.8, fill: { color: INK, transparency: 95 }, line: { type: "none" } });
  txt(s, [b("Day-90 test  "), p("Routine screening answered in 2 weeks or less.   Zero customer data in unapproved tools.   Run-rate at $14.0M.   At least one method licensed or refused with evidence.")],
    { x: L + 0.3, y: 5.65, w: CW - 0.6, h: 0.8, fontSize: 12, valign: "middle" });
}

// ---------------------------------------------------------------- 9. 18-month roadmap
{
  const s = slide();
  title(s, "18 months: govern, re-contract, then differentiate, with a gate before each phase");
  const phases = [
    ["Months 0–3", "Govern and prove", ["Policy, sandbox, legal fast lane", "Signals and review analysis live", "Parallel runs, first licenses", "Renewal 1"], "Gate: zero leaks, first calibration results"],
    ["Months 3–9", "Re-contract and consolidate", ["Renewals 2 and 3 on new terms, three agencies become two", "Repository live with the last 3 years of studies", "Customer-level data approved for chosen tools", "Luma Circle at 10,000 members across US and EU"], "Gate: repository live and legal approval, or no build"],
    ["Months 9–18", "Differentiate", ["Trend engine with a partner, if the backtest passed", "Insight leads in every launch and pricing decision", "Synthetic customers grounded in Luma Circle data, licensed segment by segment", "$9.6M run-rate from month 12"], "Gate: run-rate and quality metrics hold together"],
  ];
  const w = 3.75, gap = (CW - 3 * w) / 2;
  phases.forEach(([when, name, items, gate], i) => {
    const x = L + i * (w + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.6, w, h: 0.1, fill: { color: BERRY, transparency: 60 - i * 30 }, line: { type: "none" } });
    txt(s, when, { x, y: 1.82, w, h: 0.3, fontSize: 11, ...faint });
    txt(s, name, { x, y: 2.1, w, h: 0.45, fontFace: H, fontSize: 19 });
    txt(s, items.map((t, j) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < items.length - 1 } })),
      { x, y: 2.6, w, h: 1.75, fontSize: 11, ...muted, paraSpaceAfter: 4 });
    txt(s, gate, { x, y: 4.35, w, h: 0.45, fontSize: 10.5, bold: true, ...berry });
  });
  rule(s, L, 4.98, CW);
  txt(s, "The same 24 people, new jobs", { x: L, y: 5.1, w: 3.2, h: 0.35, fontSize: 13, bold: true });
  const roles = [["8", "insight leads", "in category decisions"], ["6", "qual craft", "the why, shade, identity"], ["3", "signals desk", "trend brief, Luma Circle"], ["3", "methods", "calibration, AI licenses"], ["2", "repository", "data, privacy, vendors"], ["2", "leadership", "head and deputy"]];
  const rw = 1.48;
  roles.forEach(([k, a, c], i) => {
    const x = L + 3.3 + i * rw;
    txt(s, [p(k + " ", { fontFace: H, fontSize: 22, color: BERRY }), p(a, { fontSize: 11, bold: true })], { x, y: 5.08, w: rw - 0.08, h: 0.45, valign: "bottom" });
    txt(s, c, { x, y: 5.58, w: rw - 0.08, h: 0.5, fontSize: 9.5, ...faint });
  });
  txt(s, "Skills come from training all 24, two researchers re-skilled into methods and data with a borrowed analyst, and a data-science partner on retainer. No new external hires assumed.",
    { x: L, y: 6.25, w: CW, h: 0.4, fontSize: 10.5, ...muted });
}

// ---------------------------------------------------------------- 10. Metrics and risks
{
  const s = slide();
  title(s, "We measure decisions influenced, not reports shipped, and we manage five risks from day one");
  const r = (a, b1, c, d) => [a, { text: b1, options: { align: "center" } }, { text: c, options: { align: "center" } }, { text: d, options: { align: "center", bold: true, color: BERRY } }];
  table(s, [
    ["Metric", "Today", "Month 12", "Month 18"],
    r("Brief to answer, routine screening", "6–10 wks", "48 hrs", "48 hrs"),
    r("Brief to answer, full study", "6–10 wks", "3 wks", "2 wks"),
    r("Launch and pricing decisions with insight input before the call", "~30%*", "80%", "95%"),
    r("Launch forecast error on the Forecast Ledger (today: Glow Drops)", "−60%", "±30%", "±20%"),
    r("AI themes traceable to real comments", "not tracked", "100%", "100%"),
    r("Launch tests with Gen Z and deeper-tone samples", "uneven", "100%", "100%"),
    r("Luma Circle cells filled: 10 Monk tones × age bands", "no panel", "100%", "100%"),
    r("Customer data in unapproved tools", "unknown", "0", "0"),
    r("Insights run-rate", "$16.0M", "$9.6M", "≤ $9.6M"),
  ], { x: L, y: 1.6, w: 6.9, colW: [3.6, 1.1, 1.1, 1.1], fontSize: 10.5, rowH: 0.41 });
  txt(s, "* Assumption. We measure the real baseline in the first 30 days and keep the targets relative to it.", { x: L, y: 5.95, w: 6.9, h: 0.25, fontSize: 9, ...faint });

  const x = 7.95, w = CW + L - x;
  txt(s, "Biggest risks and what we do about them", { x, y: 1.6, w, h: 0.35, fontSize: 13.5, bold: true });
  const risks = [
    ["Shadow AI leaks skin and hair data", "Sandbox by day 30, clear policy, data-loss monitoring"],
    ["Synthetic answers get over-trusted", "License system. High-stakes calls always use real customers"],
    ["Data stays stuck at agencies", "Data-return clauses at every renewal. Start with 3 years"],
    ["Leaders keep bypassing the team", "48-hour answers, insight leads inside decisions"],
    ["Savings fall short", "Quarterly CFO checkpoint. Cut agency volume first, never the real-customer checks"],
  ];
  risks.forEach(([k, v], i) => {
    const y = 2.05 + i * 0.82;
    rule(s, x, y, w);
    txt(s, k, { x, y: y + 0.08, w, h: 0.3, fontSize: 11.5, bold: true });
    txt(s, v, { x, y: y + 0.38, w, h: 0.4, fontSize: 10.5, ...muted });
  });
}

// ---------------------------------------------------------------- AI disclosure (not counted)
{
  const s = slide();
  title(s, "AI disclosure");
  const blocks = [
    ["Where we used AI", "Heavily. A general-purpose AI assistant read the brief, searched for outside research, drafted the first version of the strategy and the budget model, and wrote the code that lays out these slides. The team then challenged and rewrote it."],
    ["Where it helped", "Speed: a full first draft and a consistent budget model in hours, so our time went to arguing about the choices. It also caught numbers that disagreed between slides."],
    ["Where it got it wrong or misled us", "It mixed up survey statistics: a widely cited “77% of employees leak data” figure counts only employees who already use AI tools. It repeated unverified secondary claims, such as launch sales figures that differ by source. Its drafts sounded more certain about AI accuracy than the pilot supports, the same over-confidence our deck warns about."],
    ["What we did about it", "Checked every cited figure against its source and dropped what we could not verify. Labeled every estimate as an assumption. Applied our own rule: no AI output used without tracing it back to the brief or a source."],
  ];
  blocks.forEach(([h, t], i) => {
    const x = L + (i % 2) * 6.15, y = 1.6 + Math.floor(i / 2) * 2.4;
    rule(s, x, y, 5.9);
    txt(s, h, { x, y: y + 0.12, w: 5.9, h: 0.35, fontSize: 13.5, bold: true, ...(i === 2 ? berry : ink) });
    txt(s, t, { x, y: y + 0.55, w: 5.9, h: 1.7, fontSize: 11.5, ...muted });
  });
}

// ---------------------------------------------------------------- References (not counted)
{
  const s = slide();
  title(s, "References");
  const refs = [
    "Bain & Company, “Synthetic Customers Earn Their Stripes.” bain.com/insights/synthetic-customers-earn-their-stripes",
    "Maier et al. (2025), “LLMs Reproduce Human Purchase Intent via Semantic Similarity Elicitation of Likert Ratings.” arXiv:2510.08338",
    "Li, Li and Qiu (2025), “ChatGPT is not A Man but Das Man: Representativeness and Structural Consistency of Silicon Samples.” arXiv:2507.02919",
    "Kim et al. (2025), “How Large Language Models Systematically Misrepresent American Climate Opinions.” arXiv:2512.23889",
    "Google Research, Monk Skin Tone Scale. blog.google/technology/research/ai-monk-scale-skin-tone-story",
    "Regulation (EU) 2016/679 (GDPR), Art. 9 (special categories) and Art. 83(5) (fines up to 4% of worldwide annual turnover)",
    "TELUS Digital (2025) survey: 57% of enterprise employees entered confidential information into public AI tools",
    "Qualtrics (2025), 2026 Market Research Trends report. Harris Poll and QuestDIY (2025) survey of US market researchers",
    "Estée Lauder Companies, fiscal 2025 results (Aug 20, 2025): gross margin 74.0%",
    "Salary.com (2025), Consumer Insights Manager salary. BLS (2026), Employer Costs for Employee Compensation, December 2025: benefits 29.9% of private-industry pay",
    "Drive Research and AQR, qualitative research pricing guides (focus groups $7k to $20k per group, small studies $20k to $80k)",
    "Case brief: UC Berkeley HBSA x BCEC, “The Luma Challenge: Reimagining Customer Insights.” All Luma figures, pilot results and constraints",
  ];
  txt(s, refs.map((t, i) => ({ text: t, options: { bullet: { type: "number" }, breakLine: i < refs.length - 1 } })),
    { x: L, y: 1.55, w: CW, h: 5.2, fontSize: 11, ...muted, paraSpaceAfter: 6 });
}

pres.writeFile({ fileName: OUT }).then(f => console.log("wrote " + f));
