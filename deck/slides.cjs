// Content slides 1-10. Lean text, one visual per slide. Detail lives in docs/script.md and docs/qa-prep.md.
// All dollar figures come from model/budget.py.
module.exports = function contentSlides(k) {
  const { pres, slide, title, txt, rule, source, b, p, br, table, L, CW, H, B, INK, BERRY, BG, ink, muted, faint, berry } = k;
  const box = (s, x, y, w, h, o = {}) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, line: { type: "none" }, fill: { color: INK, transparency: 95 }, ...o });
  const bar = (s, x, y, w, h, color, transparency = 0) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, line: { type: "none" }, fill: { color, transparency } });
  const big = (s, text, o) => txt(s, text, { fontFace: H, fontSize: 44, ...berry, ...o });
  const RIGHT = L + CW;

  // ---------------------------------------------------------------- 1. Point of view, opened by the pilot finding
  {
    const s = slide();
    title(s, "Luma’s insights team should become its customer truth desk: AI does the volume, the team owns the judgment");
    // left: the hook
    const lw = 6.0;
    txt(s, "The AI pilot, read closely", { x: L, y: 1.6, w: lw, h: 0.3, fontSize: 11, bold: true, ...muted });
    const r = 0.17, dg = 0.44;
    for (let i = 0; i < 12; i++) {
      const miss = i >= 9, x = L + i * dg, y = 2.05;
      s.addShape(pres.shapes.OVAL, { x, y, w: 2 * r, h: 2 * r, fill: miss ? { color: BG } : { color: INK, transparency: 35 }, line: miss ? { color: BERRY, width: 1.5 } : { type: "none" } });
    }
    txt(s, [p("9 of 12", { bold: true, color: INK }), p(" concepts ranked the same as the real survey")], { x: L, y: 2.5, w: lw, h: 0.3, fontSize: 12, ...muted });
    const segs = ["Gen Z", "Deeper skin tones", "Premium buyers"];
    let sx = L;
    segs.forEach((t) => {
      const w = 0.32 + t.length * 0.095;
      s.addShape(pres.shapes.RECTANGLE, { x: sx, y: 3.05, w, h: 0.42, fill: { color: BERRY }, line: { type: "none" } });
      txt(s, "✕  " + t, { x: sx, y: 3.05, w, h: 0.42, fontSize: 11.5, bold: true, align: "center", valign: "middle", color: BG });
      sx += w + 0.12;
    });
    txt(s, "But it failed on these, the customers Luma needs to grow", { x: L, y: 3.55, w: lw, h: 0.3, fontSize: 12, ...muted });
    txt(s, "Right where Luma already knows the answer. Wrong where its growth is.", { x: L, y: 4.0, w: lw, h: 0.85, fontFace: H, fontSize: 21, ...berry });

    // right: what the team becomes
    const x = 7.35, w = RIGHT - x;
    txt(s, "So the team becomes", { x, y: 1.6, w, h: 0.3, fontSize: 11, bold: true, ...muted });
    const cols = [
      ["Always-on signals", "A rival already halved its development cycle this way. Glow Drops failed on a 9-month-old test."],
      ["Inside the decision", "An insight lead in every launch and pricing call. Routine answers in 48 hours."],
      ["Owner of the customers AI misses", "Luma Circle: a consented panel, 40% non-customers found through creators."],
    ];
    cols.forEach(([h, t], i) => {
      const y = 1.98 + i * 0.98;
      rule(s, x, y, w, { color: BERRY, transparency: 0, width: 1.25 });
      txt(s, h, { x, y: y + 0.08, w, h: 0.38, fontFace: H, fontSize: 17 });
      txt(s, t, { x, y: y + 0.46, w, h: 0.5, fontSize: 11.5, ...muted });
    });

    bar(s, L, 5.05, CW, 0.82, BERRY);
    s.addText([b("Calibrate before you cut.  ", { fontFace: H, fontSize: 19 }),
      p("Every method, AI, agency or human, is scored on a Forecast Ledger against real launches. Only proven methods answer.", { fontSize: 13 })],
      { x: L + 0.3, y: 5.05, w: CW - 0.6, h: 0.82, fontFace: B, color: BG, margin: 0, valign: "middle" });
    txt(s, [b("We will not  ", { color: BERRY }), p("build proprietary AI in year one   ·   let synthetic data decide for Gen Z, deeper skin tones or premium   ·   count the 40% as year-one cash")],
      { x: L, y: 6.1, w: CW, h: 0.4, fontSize: 11.5, ...muted });
    source(s, "Pilot results from the case brief. The 9 of 12 match and the segment failures are separate findings.");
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
    txt(s, "What we ask the CFO", { x, y: 4.4, w, h: 0.35, fontSize: 13.5, bold: true, ...berry });
    txt(s, [
      br("Judge us on the month-12 run-rate."),
      br("Fund the $1.5M from year-one savings."),
      p("Check in every quarter. Real-customer checks are cut last."),
    ], { x, y: 4.78, w, h: 1.0, fontSize: 12, ...muted, paraSpaceAfter: 3 });
    txt(s, [b("If 40% in year-one cash is a must: ", { color: INK }), p("closing the $3.4M gap means freezing new qual for a full year and skipping the parallel runs, the repository and training. That is the too-deep path on the next slide.")],
      { x, y: 5.8, w, h: 0.85, fontSize: 10.5, ...muted });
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
    title(s, "Buy the commodity, partner for the craft, own what makes Luma different, and build last");
    const cols = [
      ["Buy", "Vendors improve faster than Luma could", ["One AI research platform, ~30 seats", "Review analytics that trace every theme", "Social and retail trend feeds"]],
      ["Partner", "Craft Luma can’t staff", ["2 agencies on new AI terms", "Deep qual and ethnography", "Inclusive recruiting, shade studies"]],
      ["Own", "What competitors can’t copy", ["Luma Circle panel, 40% non-customers", "One repository of every study", "Forecast Ledger and AI licenses"]],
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

  // ---------------------------------------------------------------- 6. Agency renewals + innovation decision tree
  {
    const s = slide();
    title(s, "Use the three renewals to reprice, re-scope and go from three agencies to two, and make the innovation team prove its idea first");
    const hdr = (t) => ({ text: t, options: { bold: true, color: INK, transparency: 0 } });
    table(s, [
      ["", hdr("Agency A"), hdr("Agency B"), hdr("Agency C")],
      ["AI maturity (assumed)", "High", "Medium", "Low"],
      ["Contract renews", "Month 3", "Month 6", "Month 10"],
      ["Bake-off must show", "Its 30% saving holds in every segment", "Human depth AI cannot match", "It can close the gap"],
      ["Role after renewal", "AI-moderated waves, continuous tracker", "Deep qual, ethnography, shade studies", { text: "Exit. Volume moves to A and Luma Circle", options: { color: BERRY, bold: true } }],
    ], { x: L, y: 1.75, w: 7.3, colW: [1.9, 1.8, 1.8, 1.8], fontSize: 11, rowH: 0.5, boldFirst: true });
    txt(s, "Bake-off: each agency runs its AI method on the same closed study with a known outcome, scored segment by segment.", { x: L, y: 4.7, w: 7.3, h: 0.45, fontSize: 10.5, ...faint });
    txt(s, "Terms in every new contract", { x: L, y: 5.25, w: 7.3, h: 0.3, fontSize: 12, bold: true });
    const terms = ["Raw data back to Luma in 30 days", "AI use disclosed per deliverable", "Accuracy shown by segment", "No vendor training on Luma data", "AI work priced 30% lower"];
    const tw = (7.3 - 0.15 * 4) / 5;
    terms.forEach((t, i) => {
      const x = L + i * (tw + 0.15);
      rule(s, x, 5.62, tw, { color: BERRY, transparency: 0, width: 1.25 });
      txt(s, t, { x, y: 5.72, w: tw, h: 0.7, fontSize: 10.5, ...muted });
    });

    // decision tree, outlined nodes and thin connectors
    const x = 8.45, w = RIGHT - x;
    txt(s, "Innovation team’s trend engine", { x, y: 1.75, w, h: 0.3, fontSize: 12, bold: true });
    const node = (nx, ny, nw, nh, t, strong) => {
      s.addShape(pres.shapes.RECTANGLE, { x: nx, y: ny, w: nw, h: nh, fill: { color: strong ? BERRY : BG }, line: { color: strong ? BERRY : INK, width: 0.75, transparency: strong ? 0 : 40 } });
      txt(s, t, { x: nx + 0.12, y: ny, w: nw - 0.24, h: nh, fontSize: 10.5, valign: "middle", ...(strong ? { color: BG, bold: true } : ink) });
    };
    const line = (x1, y1, x2, y2) => s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), line: { color: INK, transparency: 50, width: 0.75 } });
    node(x, 2.2, w, 0.95, "Backtest 18 months of public data: would it have flagged the Glow Drops shift 3+ months early?", false);
    const mid = x + w / 2, bw2 = (w - 0.3) / 2;
    line(mid, 3.15, mid, 3.45);
    line(x + bw2 / 2, 3.45, x + w - bw2 / 2, 3.45);
    line(x + bw2 / 2, 3.45, x + bw2 / 2, 3.7);
    line(x + w - bw2 / 2, 3.45, x + w - bw2 / 2, 3.7);
    txt(s, "Pass", { x, y: 3.75, w: bw2, h: 0.25, fontSize: 10, bold: true, align: "center", ...berry });
    txt(s, "Fail", { x: x + bw2 + 0.3, y: 3.75, w: bw2, h: 0.25, fontSize: 10, bold: true, align: "center", ...faint });
    node(x, 4.05, bw2, 1.0, "Build with a partner from month 9, capped at $0.5M", true);
    node(x + bw2 + 0.3, 4.05, bw2, 1.0, "Keep buying signal feeds. No sunk cost", false);
    txt(s, "No build before an owner is named: insights owns use, the central data team and a partner maintain it.", { x, y: 5.35, w, h: 0.75, fontSize: 10.5, ...faint });
  }

  // ---------------------------------------------------------------- 7. Trust map, consulting 2x2 with plotted use cases
  {
    const s = slide();
    title(s, "AI answers only where customers are stable and well represented in its data, and every pilot miss fell outside that zone");
    const px = L + 0.55, py = 1.85, pw = 7.0, ph = 4.35;
    // AI zone shading (top-left quadrant), axes, midlines
    s.addShape(pres.shapes.RECTANGLE, { x: px, y: py, w: pw / 2, h: ph / 2, fill: { color: BERRY, transparency: 90 }, line: { type: "none" } });
    s.addShape(pres.shapes.LINE, { x: px, y: py - 0.1, w: 0, h: ph + 0.1, line: { color: INK, width: 1, transparency: 30, beginArrowType: "triangle" } });
    s.addShape(pres.shapes.LINE, { x: px, y: py + ph, w: pw + 0.1, h: 0, line: { color: INK, width: 1, transparency: 30, endArrowType: "triangle" } });
    s.addShape(pres.shapes.LINE, { x: px + pw / 2, y: py, w: 0, h: ph, line: { color: INK, width: 0.75, transparency: 70, dashType: "dash" } });
    s.addShape(pres.shapes.LINE, { x: px, y: py + ph / 2, w: pw, h: 0, line: { color: INK, width: 0.75, transparency: 70, dashType: "dash" } });
    txt(s, "Well represented in AI training data", { x: L - 0.05, y: py - 0.38, w: 4, h: 0.25, fontSize: 9.5, bold: true, ...muted });
    txt(s, "Customers change fast", { x: px + pw - 2.6, y: py + ph + 0.1, w: 2.7, h: 0.25, fontSize: 9.5, bold: true, align: "right", ...muted });
    txt(s, "Stable", { x: px, y: py + ph + 0.1, w: 1.5, h: 0.25, fontSize: 9.5, ...faint });
    txt(s, "Poorly", { x: L - 0.05, y: py + ph - 0.3, w: 0.55, h: 0.25, fontSize: 9.5, ...faint });
    const ql = [[0, 0, "AI ANSWERS", true], [1, 0, "AI FLAGS, PEOPLE CONFIRM"], [0, 1, "REAL CUSTOMERS MEASURE"], [1, 1, "PEOPLE LEAD"]];
    ql.forEach(([cx, cy, t, ok]) => txt(s, t, { x: px + cx * pw / 2 + 0.15, y: py + cy * ph / 2 + 0.12, w: pw / 2 - 0.3, h: 0.25, fontSize: 10, bold: true, charSpacing: 0.5, ...(ok ? berry : faint) }));
    // plotted use cases: [x 0-1 change, y 0-1 representation, label, kind]
    const pts = [
      [0.16, 0.8, "Mainstream concept screening", "hit"],
      [0.3, 0.64, "Copy and claim tests", "hit"],
      [0.12, 0.6, "Review themes", "hit"],
      [0.62, 0.76, "Ingredient trends", "gd"],
      [0.33, 0.32, "Premium pricing", "miss"],
      [0.14, 0.16, "Shade range, deeper tones", "miss"],
      [0.8, 0.3, "Gen Z preferences", "miss"],
      [0.62, 0.12, "Confidence, self-expression", "miss"],
    ];
    pts.forEach(([u, v, label, kind]) => {
      const cx = px + u * pw, cy = py + (1 - v) * ph, r = 0.16;
      if (kind === "gd") {
        s.addShape(pres.shapes.DIAMOND, { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, fill: { color: INK }, line: { type: "none" } });
      } else {
        s.addShape(pres.shapes.OVAL, { x: cx - r / 1.3, y: cy - r / 1.3, w: 2 * r / 1.3, h: 2 * r / 1.3, fill: { color: kind === "miss" ? BERRY : INK, transparency: kind === "miss" ? 0 : 30 }, line: { color: BG, width: 1.5 } });
      }
      txt(s, label, { x: cx + 0.2, y: cy - 0.14, w: 2.3, h: 0.28, fontSize: 10.5, ...ink });
    });
    // legend
    const ly = py + ph + 0.5;
    [["hit", "Pilot matched real survey"], ["miss", "Pilot missed"], ["gd", "Glow Drops shift"]].forEach(([kind, t], i) => {
      const lx = px + i * 2.45;
      if (kind === "gd") s.addShape(pres.shapes.DIAMOND, { x: lx, y: ly + 0.03, w: 0.2, h: 0.2, fill: { color: INK }, line: { type: "none" } });
      else s.addShape(pres.shapes.OVAL, { x: lx, y: ly + 0.04, w: 0.18, h: 0.18, fill: { color: kind === "miss" ? BERRY : INK, transparency: kind === "miss" ? 0 : 30 }, line: { type: "none" } });
      txt(s, t, { x: lx + 0.28, y: ly, w: 2.1, h: 0.26, fontSize: 10, ...muted });
    });

    const x = 8.75, w = RIGHT - x;
    txt(s, "Why AI fails outside the zone", { x, y: 1.85, w, h: 0.3, fontSize: 12, bold: true });
    txt(s, [
      br("1.  Stale by construction. It learns from the past, so it cannot see a new shift."),
      p("2.  Pulled to the average. It flattens minority groups toward the mean."),
    ], { x, y: 2.25, w, h: 1.4, fontSize: 11.5, ...muted, paraSpaceAfter: 6 });
    rule(s, x, 3.8, w);
    txt(s, "How a method earns the zone", { x, y: 3.95, w, h: 0.3, fontSize: 12, bold: true, ...berry });
    txt(s, [
      br("85% match with real customers in every segment"),
      br("Every output traced to real data"),
      br("Re-tested every 6 months"),
      p("Approved by Head of Insights and Legal"),
    ], { x, y: 4.35, w, h: 1.1, fontSize: 11.5, ...muted, paraSpaceAfter: 4 });
    txt(s, "Today the pilot scores 75%, so AI shortlists and real customers decide.", { x, y: 5.55, w, h: 0.6, fontSize: 11, bold: true, ...ink });
    source(s, "Placement is our judgment from the pilot results. Bain, “Synthetic Customers Earn Their Stripes.” Li, Li and Qiu (2025); Kim et al. (2025).");
  }

  // ---------------------------------------------------------------- 8. First 90 days
  {
    const s = slide();
    title(s, "First 90 days: stop the leaks, prove the methods, use the first renewal");
    const cols = [
      ["Days 1–30", "Govern", [["AI policy and an approved sandbox", "Legal, IT"], ["Legal fast lane for 3 tools on public data", "Legal"], ["Luma Circle consent and privacy review", "Legal, Insights"]]],
      ["Days 31–60", "Prove", [["Review analysis and trend signals live", "Signals desk"], ["AI vs real customers on 2 live tests", "Methods team"], ["Agency bake-off", "Insights, Procurement"]]],
      ["Days 61–90", "Commit", [["Renewal 1 signed on new terms", "Procurement"], ["2,000 Circle members, 40% non-buyers", "Signals desk"], ["Forecast Ledger live", "Methods team"]]],
    ];
    const w = 3.75, gap = (CW - 3 * w) / 2;
    cols.forEach(([when, word, items], i) => {
      const x = L + i * (w + gap);
      bar(s, x, 1.7, w, 0.1, BERRY, 60 - i * 30);
      txt(s, when, { x, y: 1.95, w, h: 0.3, fontSize: 11.5, ...faint });
      txt(s, word, { x, y: 2.25, w, h: 0.55, fontFace: H, fontSize: 26 });
      items.forEach(([t, who], j) => {
        const y = 2.95 + j * 0.78;
        rule(s, x, y, w);
        txt(s, t, { x, y: y + 0.08, w, h: 0.45, fontSize: 12.5, ...muted });
        txt(s, who, { x, y: y + 0.5, w, h: 0.25, fontSize: 9.5, bold: true, ...berry });
      });
    });
    txt(s, [b("Sponsors: ", { color: INK }), p("CFO and CMO.   "), b("Owner: ", { color: INK }), p("Head of Insights.   "), b("AI licenses approved by: ", { color: INK }), p("Head of Insights and Legal, reported to the CFO each quarter.")],
      { x: L, y: 5.35, w: CW, h: 0.3, fontSize: 11, ...muted });
    bar(s, L, 5.75, CW, 0.75, INK, 95);
    txt(s, "Day-90 test", { x: L + 0.3, y: 5.75, w: 2, h: 0.75, fontSize: 13, bold: true, valign: "middle", ...berry });
    const tests = ["Screening in ≤ 2 weeks", "0 customer data leaks", "$14.0M run-rate", "1 method licensed or refused"];
    tests.forEach((t, i) => txt(s, t, { x: L + 2.2 + i * 2.45, y: 5.75, w: 2.35, h: 0.75, fontSize: 12.5, valign: "middle", ...ink }));
  }

  // ---------------------------------------------------------------- 9. 18-month roadmap, consulting Gantt
  {
    const s = slide();
    title(s, "18-month roadmap: govern, re-contract, then differentiate, with a go or no-go gate before each phase");
    const x0 = L + 2.2, mw = (RIGHT - x0) / 18, y0 = 2.3, lh = 0.5;
    // phase chevrons
    const phases = [[0, 3, "1. Govern"], [3, 9, "2. Re-contract"], [9, 18, "3. Differentiate"]];
    phases.forEach(([a, z, t], i) => {
      s.addShape(i === 0 ? pres.shapes.PENTAGON : pres.shapes.CHEVRON, { x: x0 + a * mw, y: 1.6, w: (z - a) * mw + 0.12, h: 0.42, fill: { color: BERRY, transparency: [35, 15, 0][i] }, line: { color: BG, width: 2 } });
      txt(s, t, { x: x0 + a * mw + 0.25, y: 1.6, w: (z - a) * mw - 0.3, h: 0.42, fontSize: 11, bold: true, valign: "middle", color: BG });
    });
    // month grid
    [0, 3, 6, 9, 12, 15, 18].forEach(m => {
      s.addShape(pres.shapes.LINE, { x: x0 + m * mw, y: y0 - 0.1, w: 0, h: 6 * lh + 0.1, line: { color: INK, transparency: 88, width: 0.5 } });
      txt(s, "M" + m, { x: x0 + m * mw - 0.3, y: y0 + 6 * lh + 0.03, w: 0.6, h: 0.22, fontSize: 9, align: "center", ...faint });
    });
    const lanes = [
      ["Agency renewals", [[0, 1.5]], [[3, "Agency A"], [6, "Agency B"], [10, "Agency C"]]],
      ["Governance", [[0, 18]], [[1, "Sandbox"], [3, "First licenses"]]],
      ["Repository", [[1, 18]], [[9, "Live"]]],
      ["Luma Circle", [[0, 18]], [[2.5, "2,000 members"], [9, "10,000"]]],
      ["Forecast Ledger", [[2.5, 18]], [[2.5, "Live"]]],
      ["Trend engine", [[1.5, 3], [9, 18]], [[3, "Backtest result"]]],
    ];
    lanes.forEach(([name, spans, marks], i) => {
      const y = y0 + i * lh;
      rule(s, L, y + lh, RIGHT - L, { transparency: 88 });
      txt(s, name, { x: L, y, w: 2.1, h: lh, fontSize: 11.5, bold: true, valign: "middle" });
      spans.forEach(([a, z]) => s.addShape(pres.shapes.RECTANGLE, { x: x0 + a * mw, y: y + lh / 2 - 0.06, w: (z - a) * mw, h: 0.12, fill: { color: INK, transparency: 55 }, line: { type: "none" } }));
      marks.forEach(([m, t]) => {
        s.addShape(pres.shapes.DIAMOND, { x: x0 + m * mw - 0.12, y: y + lh / 2 - 0.12, w: 0.24, h: 0.24, fill: { color: BERRY }, line: { color: BG, width: 1 } });
        txt(s, t, { x: x0 + m * mw + 0.15, y: y + 0.0, w: t.length > 8 ? 1.4 : 0.8, h: 0.22, fontSize: 9.5, ...ink });
      });
    });
    // gates
    const yb = y0 + 6 * lh;
    [[3, "Gate 1: zero leaks"], [9, "Gate 2: repository + legal, or no build"], [12, "Gate 3: $9.6M"]].forEach(([m, t], i) => {
      s.addShape(pres.shapes.LINE, { x: x0 + m * mw, y: y0 - 0.15, w: 0, h: 6 * lh + 0.15, line: { color: BERRY, width: 1.25, dashType: "dash" } });
      txt(s, t, { x: x0 + m * mw + 0.08, y: yb + 0.32, w: i === 1 ? 1.55 : 2.0, h: 0.25, fontSize: 9.5, bold: true, ...berry });
    });
    // run-rate
    txt(s, "Run-rate, $M", { x: L, y: yb + 0.95, w: 2.1, h: 0.3, fontSize: 11.5, bold: true, valign: "middle" });
    [[0, "16.0"], [3, "14.0"], [6, "12.0"], [9, "10.4"], [12, "9.6"]].forEach(([m, t], i) => txt(s, t, { x: x0 + m * mw - 0.35, y: yb + 0.95, w: 0.7, h: 0.3, fontSize: 11, align: "center", valign: "middle", bold: i === 4, ...(i === 4 ? berry : ink) }));
    // team strip
    txt(s, "Same 24 people:  8 insight leads in decisions  ·  6 qual craft  ·  3 signals and Luma Circle  ·  3 methods and AI  ·  2 repository  ·  2 leadership",
      { x: L, y: 6.62, w: CW, h: 0.3, fontSize: 10.5, ...muted });
  }

  // ---------------------------------------------------------------- 10. Metrics + risks
  {
    const s = slide();
    title(s, "We measure decisions influenced, not reports shipped");
    const kpis = [
      ["Research time per launch", "8 wks", "2 wks", "full study by month 18, to keep pace with a halved cycle"],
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
    txt(s, "Also tracked: routine screening in 48 hours, 100% of AI themes traced to real quotes, every Luma Circle cell filled (10 skin tones × age bands), zero customer data in unapproved tools. *~30% is an assumption, measured in month 1.",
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
