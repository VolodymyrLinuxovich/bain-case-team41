// Content slides 1-10. Lean text, one visual per slide. Detail lives in docs/script.md and docs/qa-prep.md.
// All dollar figures come from model/budget.py.
module.exports = function contentSlides(k) {
  const { pres, slide, title, txt, rule, source, b, p, br, L, CW, H, B, INK, BERRY, BG, ink, muted, faint, berry } = k;
  const box = (s, x, y, w, h, o = {}) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, line: { type: "none" }, fill: { color: INK, transparency: 95 }, ...o });
  const bar = (s, x, y, w, h, color, transparency = 0) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, line: { type: "none" }, fill: { color, transparency } });
  const big = (s, text, o) => txt(s, text, { fontFace: H, fontSize: 44, ...berry, ...o });
  const RIGHT = L + CW;

  // ---------------------------------------------------------------- 1. Point of view
  {
    const s = slide();
    title(s, [p("Luma’s insights team should become its "), p("customer truth desk", { italic: true, color: BERRY }), p(". AI does the volume. The team owns the judgment.")]);
    const cols = [
      ["Always-on signals", "Glow Drops failed on a 9-month-old test. Live signals catch a shift in weeks."],
      ["Inside the decision", "An insight lead in every launch and pricing call. Routine answers in 48 hours."],
      ["Own the customers", "Luma Circle: a consented panel of the real customers AI gets wrong."],
    ];
    const w = 3.75, gap = (CW - 3 * w) / 2;
    cols.forEach(([h, t], i) => {
      const x = L + i * (w + gap);
      rule(s, x, 1.85, w, { color: BERRY, transparency: 0, width: 1.5 });
      txt(s, h, { x, y: 2.0, w, h: 0.5, fontFace: H, fontSize: 22 });
      txt(s, t, { x, y: 2.6, w, h: 1.0, fontSize: 14, ...muted });
    });
    bar(s, L, 3.95, CW, 1.0, BERRY);
    s.addText([b("Calibrate before you cut.  ", { fontFace: H, fontSize: 20 }),
      p("Every method is scored on a Forecast Ledger against real launches. Only proven methods answer.", { fontSize: 14 })],
      { x: L + 0.3, y: 3.95, w: CW - 0.6, h: 1.0, fontFace: B, color: BG, margin: 0, valign: "middle" });
    txt(s, "We will not", { x: L, y: 5.35, w: 3, h: 0.3, fontSize: 12, bold: true, ...berry });
    const nots = ["Build proprietary AI in year one", "Let synthetic data decide for Gen Z, deeper skin tones or premium", "Count the 40% as year-one cash"];
    nots.forEach((t, i) => {
      const x = L + i * (w + gap);
      rule(s, x, 5.7, w);
      txt(s, t, { x, y: 5.82, w, h: 0.6, fontSize: 12.5, ...muted });
    });
  }

  // ---------------------------------------------------------------- 2. CFO math: waterfall
  {
    const s = slide();
    title(s, "With no layoffs, 40% of the budget is 54% of everything else, and agencies carry it");
    txt(s, "Insights budget, $M a year", { x: L, y: 1.55, w: 6, h: 0.3, fontSize: 11, bold: true, ...muted });
    // waterfall: start 16.0, steps, end 9.6. People $4.1M shown as the fixed base of both totals.
    const steps = [
      ["Today", 16.0, "total"],
      ["Agencies", -6.4, "cut"],
      ["Data feeds", -1.0, "cut"],
      ["Other", -0.8, "cut"],
      ["New lines", 1.8, "add"],
      ["Month 12", 9.6, "total"],
    ];
    const base = 5.55, top = 2.1, scale = (base - top) / 16, bw = 0.82, step = 1.18, x0 = L + 0.1;
    let level = 0;
    steps.forEach(([lab, v, kind], i) => {
      const x = x0 + i * step;
      let y0, y1, color, tr = 0;
      if (kind === "total") {
        y0 = 0; y1 = v; level = v;
        bar(s, x, base - (y1 - 4.1) * scale - 4.1 * scale, bw, (y1 - 4.1) * scale, INK, 75);
        bar(s, x, base - 4.1 * scale, bw, 4.1 * scale, INK, 45);
      } else {
        const from = level, to = level + v; level = to;
        y0 = Math.min(from, to); y1 = Math.max(from, to);
        color = kind === "add" ? INK : BERRY; tr = kind === "add" ? 60 : (i === 1 ? 0 : 50);
        bar(s, x, base - y1 * scale, bw, (y1 - y0) * scale, color, tr);
        if (i < steps.length - 1) {
          s.addShape(pres.shapes.LINE, { x: x - (step - bw), y: base - from * scale, w: step - bw, h: 0, line: { color: INK, transparency: 70, width: 0.75, dashType: "dash" } });
        }
      }
      const label = kind === "total" ? "$" + v.toFixed(1) : (v > 0 ? "+" : "−") + Math.abs(v).toFixed(1);
      txt(s, label, { x: x - 0.2, y: base - y1 * scale - 0.33, w: bw + 0.4, h: 0.3, fontSize: 12.5, align: "center", bold: i === 1 || i === 5, ...(i === 1 || i === 5 ? berry : ink) });
      txt(s, lab, { x: x - 0.25, y: base + 0.08, w: bw + 0.5, h: 0.28, fontSize: 11, align: "center", ...faint });
    });
    rule(s, x0 - 0.05, base, 6 * step - (step - bw) + 0.1);
    txt(s, "Dark base: 24 people, $4.1M, protected", { x: x0, y: base + 0.42, w: 5, h: 0.28, fontSize: 10, ...faint });

    const x = 8.0, w = RIGHT - x;
    big(s, "54%", { x, y: 1.7, w, h: 0.8 });
    txt(s, "of the $11.9M that is not people has to go.", { x, y: 2.5, w, h: 0.6, fontSize: 13, ...muted });
    big(s, "68%", { x, y: 3.25, w, h: 0.8 });
    txt(s, "agency cut, mostly volume: 50 qual projects become 18 human-led plus AI-moderated waves.", { x, y: 4.05, w, h: 0.8, fontSize: 13, ...muted });
    big(s, "+$1.8M", { x, y: 4.85, w, h: 0.8, ...ink });
    txt(s, "a year of new lines: Luma Circle, AI tools, repository, partner, privacy.", { x, y: 5.65, w, h: 0.6, fontSize: 13, ...muted });
    source(s, "Assumptions: $16M includes 24 people at ~$170k loaded (Salary.com 2025, BLS 2025). ~50 qual projects at ~$90k. Renewals at months 3, 6, 10.");
  }

  // ---------------------------------------------------------------- 3. CFO timing
  {
    const s = slide();
    title(s, "Savings are real but back-loaded: $9.6M run-rate by month 12, year-one cash only 19% lower");
    const vals = [["Today", 16.0, ""], ["Q1", 14.0, "Volume cuts"], ["Q2", 12.0, "Renewal 1"], ["Q3", 10.4, "Renewal 2"], ["Q4", 9.6, "Renewal 3"]];
    const base = 5.4, top = 2.35, bw = 0.8, step = 1.25;
    txt(s, "Annualized run-rate, $M", { x: L, y: 1.55, w: 6, h: 0.3, fontSize: 11, bold: true, ...muted });
    vals.forEach(([lab, v, why], i) => {
      const x = L + 0.15 + i * step, h = (base - top) * v / 16, last = i === vals.length - 1;
      bar(s, x, base - h, bw, h, last ? BERRY : INK, last ? 0 : 75);
      txt(s, "$" + v.toFixed(1), { x: x - 0.2, y: base - h - 0.33, w: bw + 0.4, h: 0.3, fontSize: 12.5, align: "center", bold: last, ...(last ? berry : ink) });
      txt(s, lab, { x: x - 0.2, y: base + 0.08, w: bw + 0.4, h: 0.25, fontSize: 11, align: "center", ...faint });
      if (why) txt(s, why, { x: x - 0.25, y: base + 0.34, w: bw + 0.5, h: 0.25, fontSize: 9.5, align: "center", ...berry });
    });
    rule(s, L + 0.05, base, 6.2);

    const x = 7.7, w = RIGHT - x;
    txt(s, "One-time cost, year one: $1.5M", { x, y: 1.6, w, h: 0.35, fontSize: 13.5, bold: true });
    const one = [["Archives into one repository", 0.6], ["Parallel runs, AI vs humans", 0.4], ["Legal, privacy, contract reviews", 0.3], ["Training all 24", 0.2]];
    one.forEach(([t, v], i) => {
      const y = 2.1 + i * 0.5;
      txt(s, t, { x, y, w: 2.8, h: 0.35, fontSize: 11.5, ...muted, valign: "middle" });
      bar(s, x + 2.85, y + 0.08, 1.7 * v / 0.6, 0.2, INK, 60);
      txt(s, "$" + v.toFixed(1) + "M", { x: x + 2.95 + 1.7 * v / 0.6, y, w: 0.7, h: 0.35, fontSize: 11, valign: "middle", ...ink });
    });
    rule(s, x, 4.3, w);
    txt(s, "What we ask the CFO", { x, y: 4.45, w, h: 0.35, fontSize: 13.5, bold: true, ...berry });
    txt(s, [
      br("Judge us on the month-12 run-rate."),
      br("Fund the $1.5M from year-one savings."),
      p("Check in every quarter. Real-customer checks are cut last."),
    ], { x, y: 4.85, w, h: 1.3, fontSize: 13, ...muted, paraSpaceAfter: 5 });
    source(s, "Year-one cash: $11.5M running spend + $1.5M one-time = $13.0M. Assumes contracts fix rates, not volumes. If not, Q1 cuts slip a quarter (+$0.65M).");
  }

  // ---------------------------------------------------------------- 4. Risk beyond dollars
  {
    const s = slide();
    title(s, "Cut too deep, too fast, and the saving is small next to what Luma puts at risk");
    txt(s, "$M", { x: L, y: 1.55, w: 3, h: 0.3, fontSize: 11, bold: true, ...muted });
    const rows = [["Saved per year by the 40% cut", 6.4, INK, 60], ["Gross profit lost to one more Glow Drops", 16.8, BERRY, 0], ["GDPR fine ceiling, 4% of revenue", 72, BERRY, 55]];
    const lx = L, lw = 3.1, bx = L + 3.2, maxw = 3.6;
    rows.forEach(([t, v, c, tr], i) => {
      const y = 1.95 + i * 0.85;
      txt(s, t, { x: lx, y, w: lw, h: 0.5, fontSize: 12, ...muted, valign: "middle" });
      const w = maxw * v / 72;
      bar(s, bx, y + 0.1, w, 0.3, c, tr);
      txt(s, "$" + (v % 1 ? v.toFixed(1) : v), { x: bx + w + 0.1, y, w: 0.9, h: 0.5, fontSize: 13, bold: true, valign: "middle", ...(i === 1 ? berry : ink) });
    });
    txt(s, "One more Glow Drops costs 2.6 years of savings.", { x: L, y: 4.6, w: 7.4, h: 0.5, fontFace: H, fontSize: 20, ...ink });

    const x = 8.5, w = RIGHT - x;
    txt(s, "What money doesn’t show", { x, y: 1.6, w, h: 0.35, fontSize: 13.5, bold: true });
    const items = [
      ["The growth customers", "The pilot failed on Gen Z, deeper skin tones and premium."],
      ["The why", "AI interviews missed confidence and self-expression."],
      ["Luma’s memory", "Drop an agency early and years of research leave with it."],
      ["The team", "Leaders already bypass it. The best people leave first."],
    ];
    items.forEach(([h, t], i) => {
      const y = 2.05 + i * 1.0;
      rule(s, x, y, w);
      txt(s, h, { x, y: y + 0.1, w, h: 0.3, fontSize: 12.5, bold: true, ...berry });
      txt(s, t, { x, y: y + 0.42, w, h: 0.5, fontSize: 11.5, ...muted });
    });
    source(s, "Assumptions: $40M first-year forecast (~2% of revenue), 60% miss, ~70% gross margin (Estée Lauder FY2025: 74%). Breakeven at a ~$15M forecast. GDPR Art. 83(5).");
  }

  // ---------------------------------------------------------------- 5. Sourcing board
  {
    const s = slide();
    title(s, [p("Sourcing: buy the commodity, partner for the craft, own what makes Luma different, "), p("build last", { italic: true, color: BERRY })]);
    const cols = [
      ["Buy", "Vendors improve faster than Luma could", ["One AI research platform, ~30 seats", "Review analytics that trace every theme", "Social and retail trend feeds"]],
      ["Partner", "Craft Luma can’t staff", ["2 agencies on new AI terms", "Deep qual and ethnography", "Inclusive recruiting, shade studies"]],
      ["Own", "What competitors can’t copy", ["Luma Circle customer panel", "One repository of every study", "Forecast Ledger and AI licenses"]],
      ["Build later", "Month 9+, only if the backtest passes", ["Early-warning trend engine with a partner, capped at $0.5M"]],
      ["Stop", "Day 30", ["Customer data in free public chatbots"]],
    ];
    const n = cols.length, gap = 0.18, w = (CW - gap * (n - 1)) / n;
    cols.forEach(([h, why, items], i) => {
      const x = L + i * (w + gap), own = h === "Own";
      box(s, x, 1.65, w, 4.75, own ? { fill: { color: BERRY, transparency: 88 } } : {});
      txt(s, h, { x: x + 0.2, y: 1.8, w: w - 0.4, h: 0.5, fontFace: H, fontSize: 24, ...(own || h === "Stop" ? berry : ink) });
      txt(s, why, { x: x + 0.2, y: 2.35, w: w - 0.4, h: 0.6, fontSize: 10.5, ...faint });
      items.forEach((t, j) => {
        const y = 3.1 + j * 0.95;
        rule(s, x + 0.2, y, w - 0.4);
        txt(s, t, { x: x + 0.2, y: y + 0.1, w: w - 0.4, h: 0.8, fontSize: 12, ...muted });
      });
    });
    source(s, "Skills: train all 24, borrow one analyst from the central data team, keep a data-science partner on retainer. No new hires.");
  }

  // ---------------------------------------------------------------- 6. Renewals + innovation test
  {
    const s = slide();
    title(s, "Use the three agency renewals as leverage, and make the innovation team prove its idea first");
    txt(s, "Before each renewal: a bake-off", { x: L, y: 1.6, w: 6.8, h: 0.35, fontSize: 13.5, bold: true });
    const flow = ["Same closed study, known outcome", "Score each agency’s AI by segment", "Keep 2 of 3"];
    const fw = 2.05, fg = 0.3;
    flow.forEach((t, i) => {
      const x = L + i * (fw + fg), last = i === 2;
      box(s, x, 2.05, fw, 1.0, last ? { fill: { color: BERRY } } : {});
      txt(s, t, { x: x + 0.15, y: 2.05, w: fw - 0.3, h: 1.0, fontSize: 12.5, valign: "middle", align: "center", ...(last ? { color: BG, bold: true } : ink) });
      if (i < 2) txt(s, "→", { x: x + fw, y: 2.05, w: fg, h: 1.0, fontSize: 16, align: "center", valign: "middle", ...faint });
    });
    txt(s, "New terms in every contract", { x: L, y: 3.45, w: 6.8, h: 0.35, fontSize: 13.5, bold: true });
    const terms = [["Data", "Raw files back to Luma in 30 days"], ["Disclosure", "What AI did, what a human checked"], ["Proof", "Accuracy by segment"], ["Privacy", "No training on Luma data"], ["Price", "AI work at least 30% cheaper"]];
    terms.forEach(([k2, v], i) => {
      const y = 3.9 + i * 0.47;
      rule(s, L, y, 6.75);
      txt(s, k2, { x: L, y: y + 0.08, w: 1.5, h: 0.35, fontSize: 12, bold: true, ...berry });
      txt(s, v, { x: L + 1.5, y: y + 0.08, w: 5.2, h: 0.35, fontSize: 12, ...muted });
    });

    const x = 7.85, w = RIGHT - x;
    box(s, x, 1.6, w, 4.85);
    const ix = x + 0.3, iw = w - 0.6;
    txt(s, "The innovation team’s test", { x: ix, y: 1.8, w: iw, h: 0.35, fontSize: 13.5, bold: true });
    txt(s, "“Would it have caught the Glow Drops shift before launch?”", { x: ix, y: 2.2, w: iw, h: 0.9, fontFace: H, fontSize: 19, italic: true, ...berry });
    txt(s, [
      br("Backtest 18 months of public data.", { bold: true, color: INK }),
      br("Pass: build with a partner from month 9, capped at $0.5M."),
      br("Fail: keep buying signals.", { paraSpaceAfter: 10 }),
      br("Glow Drops, replayed", { bold: true, color: BERRY }),
      p("The weekly brief flags the shift. A 2-week retest with real Gen Z customers runs before launch."),
    ], { x: ix, y: 3.25, w: iw, h: 3.0, fontSize: 12.5, ...muted, paraSpaceAfter: 4 });
  }

  // ---------------------------------------------------------------- 7. Trust map 2x2
  {
    const s = slide();
    title(s, [p("AI answers only where customers are stable and well represented. "), p("Every pilot miss fell outside that box.", { italic: true, color: BERRY })]);
    const gx = L + 0.95, gy = 1.95, qw = 3.35, qh = 2.15, gap = 0.08;
    txt(s, "Well represented in AI data", { x: L - 0.05, y: gy + 0.1, w: 0.9, h: 0.6, fontSize: 9.5, ...faint });
    txt(s, "Poorly represented", { x: L - 0.05, y: gy + qh + gap + 0.1, w: 0.9, h: 0.6, fontSize: 9.5, ...faint });
    txt(s, "Stable customers", { x: gx, y: gy - 0.32, w: qw, h: 0.25, fontSize: 9.5, ...faint });
    txt(s, "Fast-changing customers", { x: gx + qw + gap, y: gy - 0.32, w: qw, h: 0.25, fontSize: 9.5, ...faint });
    const quads = [
      [0, 0, "AI answers", "Mainstream concept screens, copy tests, review themes with real quotes.", "Pilot: 9 of 12 matched", true],
      [1, 0, "AI spots, humans confirm", "Ingredient and routine trends. Real customers confirm in 2 weeks.", "Glow Drops lived here", false],
      [0, 1, "Real customers measure", "Shade range, deeper skin tones, premium prices. Luma Circle, 48 hours.", "Pilot: missed deeper tones, premium", false],
      [1, 1, "Humans lead", "Gen Z, identity, self-expression. Human qual. AI only transcribes.", "Pilot: missed Gen Z, emotion", false],
    ];
    quads.forEach(([cx, cy, head, body, pilot, ok]) => {
      const x = gx + cx * (qw + gap), y = gy + cy * (qh + gap);
      box(s, x, y, qw, qh, ok ? { fill: { color: BERRY, transparency: 86 } } : {});
      txt(s, head, { x: x + 0.2, y: y + 0.15, w: qw - 0.4, h: 0.4, fontFace: H, fontSize: 18, ...(ok ? berry : ink) });
      txt(s, body, { x: x + 0.2, y: y + 0.62, w: qw - 0.4, h: 0.9, fontSize: 11.5, ...muted });
      txt(s, pilot, { x: x + 0.2, y: y + qh - 0.45, w: qw - 0.4, h: 0.3, fontSize: 10.5, bold: true, ...(ok ? berry : ink) });
    });

    const x = 8.95, w = RIGHT - x;
    txt(s, "Why AI breaks outside it", { x, y: 1.65, w, h: 0.35, fontSize: 13.5, bold: true });
    txt(s, [
      br("Stale by construction", { bold: true, color: INK }),
      br("It learns from the past. It can’t see a new shift.", { paraSpaceAfter: 8 }),
      br("Pulled to the average", { bold: true, color: INK }),
      p("It flattens minority groups toward the mean."),
    ], { x, y: 2.05, w, h: 1.9, fontSize: 12, ...muted, paraSpaceAfter: 2 });
    rule(s, x, 4.1, w);
    txt(s, "A license to answer", { x, y: 4.22, w, h: 0.35, fontSize: 13, bold: true, ...berry });
    txt(s, [
      br("85% match in every segment"),
      br("Every output traced to real data"),
      p("Re-tested every 6 months"),
    ], { x, y: 4.62, w, h: 1.1, fontSize: 12, ...muted, paraSpaceAfter: 4 });
    txt(s, "The pilot’s 75% fails the bar. AI shortlists, real customers decide.", { x, y: 5.8, w, h: 0.6, fontSize: 11, bold: true, ...ink });
    source(s, "Bain, “Synthetic Customers Earn Their Stripes” (~90% once built on internal data). Li, Li and Qiu (2025); Kim et al. (2025). Monk Skin Tone Scale.");
  }

  // ---------------------------------------------------------------- 8. First 90 days
  {
    const s = slide();
    title(s, "First 90 days: stop the leaks, prove the methods, use the first renewal");
    const cols = [
      ["Days 1–30", "Govern", ["AI policy and an approved sandbox", "Legal fast lane for 3 tools on public data", "Luma Circle consent and privacy review"]],
      ["Days 31–60", "Prove", ["Review analysis and trend signals live", "AI vs real customers on 2 live tests", "Agency bake-off"]],
      ["Days 61–90", "Commit", ["Renewal 1 signed on new terms", "First 2,000 Luma Circle members, US first", "Forecast Ledger live"]],
    ];
    const w = 3.75, gap = (CW - 3 * w) / 2;
    cols.forEach(([when, word, items], i) => {
      const x = L + i * (w + gap);
      bar(s, x, 1.7, w, 0.1, BERRY, 60 - i * 30);
      txt(s, when, { x, y: 1.95, w, h: 0.3, fontSize: 11.5, ...faint });
      txt(s, word, { x, y: 2.25, w, h: 0.55, fontFace: H, fontSize: 26 });
      items.forEach((t, j) => {
        const y = 3.0 + j * 0.72;
        rule(s, x, y, w);
        txt(s, t, { x, y: y + 0.12, w, h: 0.55, fontSize: 13, ...muted });
      });
    });
    bar(s, L, 5.45, CW, 0.95, INK, 95);
    txt(s, "Day-90 test", { x: L + 0.3, y: 5.45, w: 2, h: 0.95, fontSize: 13, bold: true, valign: "middle", ...berry });
    const tests = ["Screening in ≤ 2 weeks", "0 customer data leaks", "$14.0M run-rate", "1 method licensed or refused"];
    tests.forEach((t, i) => txt(s, t, { x: L + 2.2 + i * 2.45, y: 5.45, w: 2.35, h: 0.95, fontSize: 12.5, valign: "middle", ...ink }));
  }

  // ---------------------------------------------------------------- 9. 18-month roadmap (Gantt)
  {
    const s = slide();
    title(s, "18 months: govern, re-contract, then differentiate, with a gate before each phase");
    const x0 = L + 2.3, mw = (RIGHT - x0) / 18, y0 = 1.95, lh = 0.56;
    // month axis and phase bands
    const phases = [[0, 3, "Govern and prove"], [3, 9, "Re-contract"], [9, 18, "Differentiate"]];
    phases.forEach(([a, z, t], i) => {
      bar(s, x0 + a * mw, y0 - 0.42, (z - a) * mw - 0.04, 0.08, BERRY, 60 - i * 30);
      txt(s, t, { x: x0 + a * mw, y: y0 - 0.33, w: (z - a) * mw, h: 0.28, fontSize: 10.5, bold: true, ...ink });
    });
    const lanes = [
      ["Agencies", [[0, 1.5, "Bake-off"]], [[3, "R1"], [6, "R2"], [10, "R3"]]],
      ["Governance", [[0, 2, "Policy, sandbox"], [2, 18, "AI licenses, re-tested every 6 months"]], []],
      ["Repository", [[1, 9, "Archives pulled in"], [9, 18, "Live, grounds every tool"]], []],
      ["Luma Circle", [[0, 2.5, "Consent"], [2.5, 9, "2,000 → 10,000 members"], [9, 18, "Grounds synthetic customers"]], []],
      ["Forecast Ledger", [[2.5, 18, "Every test logs a prediction, scored after launch"]], []],
      ["Trend engine", [[1.5, 3, "Backtest"], [9, 18, "Build with partner, if passed"]], []],
    ];
    lanes.forEach(([name, spans, marks], i) => {
      const y = y0 + i * lh;
      txt(s, name, { x: L, y, w: 2.2, h: lh - 0.1, fontSize: 12, bold: true, valign: "middle" });
      spans.forEach(([a, z, t], j) => {
        const strong = j === spans.length - 1 && spans.length > 1;
        bar(s, x0 + a * mw, y + 0.06, (z - a) * mw - 0.05, lh - 0.18, strong ? BERRY : INK, strong ? 80 : 90);
        txt(s, t, { x: x0 + a * mw + 0.08, y: y + 0.06, w: (z - a) * mw - 0.15, h: lh - 0.18, fontSize: 10, valign: "middle", ...ink });
      });
      marks.forEach(([m, t]) => {
        s.addShape(pres.shapes.DIAMOND, { x: x0 + m * mw - 0.13, y: y + 0.1, w: 0.26, h: 0.26, fill: { color: BERRY }, line: { type: "none" } });
        txt(s, t, { x: x0 + m * mw + 0.15, y: y + 0.06, w: 0.5, h: 0.32, fontSize: 10, bold: true, valign: "middle", ...berry });
      });
    });
    const yb = y0 + lanes.length * lh;
    rule(s, x0, yb + 0.02, RIGHT - x0);
    [0, 3, 6, 9, 12, 15, 18].forEach(m => txt(s, "M" + m, { x: x0 + m * mw - 0.3, y: yb + 0.07, w: 0.6, h: 0.25, fontSize: 9.5, align: "center", ...faint }));
    // run-rate milestones
    txt(s, "Run-rate", { x: L, y: yb + 0.38, w: 2.2, h: 0.35, fontSize: 12, bold: true, valign: "middle" });
    [[3, "$14.0M"], [6, "$12.0M"], [9, "$10.4M"], [12, "$9.6M"]].forEach(([m, t], i) => {
      txt(s, t, { x: x0 + m * mw - 0.45, y: yb + 0.38, w: 0.9, h: 0.35, fontSize: 11.5, align: "center", valign: "middle", bold: i === 3, ...(i === 3 ? berry : ink) });
    });
    // team strip
    rule(s, L, 6.0, CW);
    txt(s, "Same 24 people, new jobs", { x: L, y: 6.08, w: 2.3, h: 0.4, fontSize: 11, bold: true, valign: "middle" });
    const roles = [["8", "insight leads"], ["6", "qual craft"], ["3", "signals and Circle"], ["3", "methods and AI"], ["2", "repository"], ["2", "leadership"]];
    const rw = (RIGHT - x0) / roles.length;
    roles.forEach(([k2, a], i) => txt(s, [p(k2 + " ", { fontFace: H, fontSize: 17, color: BERRY }), p(a, { fontSize: 11 })], { x: x0 + i * rw, y: 6.05, w: rw, h: 0.45, valign: "middle", ...muted }));
  }

  // ---------------------------------------------------------------- 10. Metrics + risks
  {
    const s = slide();
    title(s, "We measure decisions influenced, not reports shipped");
    const kpis = [
      ["Time to answer", "8 wks", "48 hrs", "routine screening, by month 12"],
      ["Decisions with insight first", "~30%*", "95%", "launch and pricing calls, by month 18"],
      ["Launch forecast error", "−60%", "±20%", "on the Forecast Ledger, by month 18"],
      ["Insights run-rate", "$16.0M", "$9.6M", "from month 12"],
    ];
    const n = kpis.length, gap = 0.2, w = (CW - gap * (n - 1)) / n;
    kpis.forEach(([h, a, z, sub], i) => {
      const x = L + i * (w + gap);
      box(s, x, 1.6, w, 2.2);
      txt(s, h, { x: x + 0.25, y: 1.75, w: w - 0.5, h: 0.35, fontSize: 12, bold: true });
      txt(s, "from " + a, { x: x + 0.25, y: 2.15, w: w - 0.5, h: 0.3, fontSize: 13, ...faint });
      txt(s, z, { x: x + 0.25, y: 2.45, w: w - 0.5, h: 0.7, fontFace: H, fontSize: 38, ...berry });
      txt(s, sub, { x: x + 0.25, y: 3.2, w: w - 0.5, h: 0.4, fontSize: 11, ...faint });
    });
    txt(s, "Also tracked: 100% of AI themes traced to real quotes, every Luma Circle cell filled (10 skin tones × age bands), zero customer data in unapproved tools. *~30% is an assumption, measured in month 1.",
      { x: L, y: 3.95, w: CW, h: 0.45, fontSize: 10, ...faint });

    txt(s, "Five risks we manage from day one", { x: L, y: 4.6, w: CW, h: 0.35, fontSize: 13.5, bold: true });
    const risks = [
      ["Shadow AI leaks", "Sandbox by day 30"],
      ["Over-trusted AI", "Licenses, real customers for big calls"],
      ["Data stuck at agencies", "Return clauses at every renewal"],
      ["Team bypassed", "48-hour answers, leads in decisions"],
      ["Savings short", "Cut volume first, never real-customer checks"],
    ];
    const rw = (CW - gap * 4) / 5;
    risks.forEach(([k2, v], i) => {
      const x = L + i * (rw + gap);
      rule(s, x, 5.05, rw, { color: BERRY, transparency: 0, width: 1.25 });
      txt(s, k2, { x, y: 5.15, w: rw, h: 0.35, fontSize: 12, bold: true });
      txt(s, v, { x, y: 5.52, w: rw, h: 0.75, fontSize: 11, ...muted });
    });
  }
};
