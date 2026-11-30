// Content slides 1-10: point of view, CFO math, CFO timing, then three problems (problem slide + solution slide each), then the roadmap.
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
    txt(s, "The AI pilot, read closely", { x: L, y: 1.6, w: lw, h: 0.3, fontSize: 12, bold: true, ...ink });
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
      s.addShape(pres.shapes.RECTANGLE, { x: sx, y: 3.05, w, h: 0.42, fill: { color: BG }, line: { color: BERRY, width: 1 } });
      txt(s, "✕  " + t, { x: sx, y: 3.05, w, h: 0.42, fontSize: 11.5, bold: true, align: "center", valign: "middle", color: BERRY });
      sx += w + 0.12;
    });
    txt(s, "But it failed on the customers Luma needs to grow", { x: L, y: 3.55, w: lw, h: 0.3, fontSize: 12, ...muted });
    txt(s, "Right where Luma already knows the answer. Wrong where its growth is.", { x: L, y: 4.0, w: lw, h: 0.85, fontFace: H, fontSize: 21, ...berry });

    // right: what the team becomes
    const x = 7.35, w = RIGHT - x;
    txt(s, "So the team becomes", { x, y: 1.6, w, h: 0.3, fontSize: 12, bold: true, ...ink });
    const cols = [
      ["Read customers every week", "Catch shifts in weeks, like the rival does"],
      ["Inside the decision", "An insights lead in every launch and pricing call"],
      ["Owner of the customers AI misses", "Luma Circle, a panel of real customers"],
    ];
    cols.forEach(([h, t], i) => {
      const y = 2.0 + i * 0.95;
      rule(s, x, y, w, { color: BERRY, transparency: 0, width: 1.25 });
      txt(s, h, { x, y: y + 0.08, w, h: 0.38, fontFace: H, fontSize: 17 });
      txt(s, t, { x, y: y + 0.46, w, h: 0.35, fontSize: 12.5, ...muted });
    });

    bar(s, L, 5.1, 0.07, 0.72, BERRY);
    s.addText([b("Prove it before you cut.  ", { fontFace: H, fontSize: 19, bold: false, color: BERRY }),
      p("Only methods proven against real launches get to answer.", { fontSize: 14 })],
      { x: L + 0.3, y: 5.1, w: CW - 0.6, h: 0.72, fontFace: B, color: INK, margin: 0, valign: "middle" });
    txt(s, [b("We will not  ", { color: BERRY }), p("build our own AI until it passes a test on past launches   |   let AI-simulated shoppers decide for growth customers   |   promise the full 40% in cash this year")],
      { x: L, y: 6.1, w: CW, h: 0.4, fontSize: 11.5, ...muted });
    source(s, "Pilot results from the case brief, reported as separate findings.");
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
      ["New costs", 1.8, "add"],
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
    txt(s, "Dark base: 24 people, $4.1M, no layoffs", { x: x0, y: base + 0.42, w: 5, h: 0.28, fontSize: 10, ...faint });

    const x = 8.0, w = RIGHT - x;
    big(s, "54%", { x, y: 1.7, w, h: 0.8 });
    txt(s, "of the $11.9M that is not people has to go.", { x, y: 2.5, w, h: 0.6, fontSize: 13, ...muted });
    big(s, "68%", { x, y: 3.25, w, h: 0.8 });
    txt(s, "agency cut, mostly by buying fewer studies: 50 in-depth studies become 18 run by people, plus cheaper AI-run interviews.", { x, y: 4.05, w, h: 0.8, fontSize: 13, ...muted });
    big(s, "+$1.8M", { x, y: 4.85, w, h: 0.8, ...ink });
    txt(s, "a year of new costs: Luma Circle, AI tools, a library of past studies, a data partner, privacy.", { x, y: 5.65, w, h: 0.6, fontSize: 13, ...muted });
    source(s, "Assumptions: $16M includes 24 people at ~$170k loaded (Salary.com 2025, BLS 2025). ~50 qual projects at ~$90k. Renewals at months 3, 6, 10.");
  }

  // ---------------------------------------------------------------- 3. CFO timing
  {
    const s = slide();
    title(s, "Savings are real but come late: spending runs at $9.6M a year by month 12, but year-one cash falls only 19%");
    const vals = [["Today", 16.0, ""], ["Q1", 14.0, "Fewer studies"], ["Q2", 12.0, "Renewal 1"], ["Q3", 10.4, "Renewal 2"], ["Q4", 9.6, "Renewal 3"]];
    const base = 5.4, top = 2.35, bw = 0.8, step = 1.25;
    txt(s, "Yearly spending rate, $M", { x: L, y: 1.55, w: 6, h: 0.3, fontSize: 11, bold: true, ...muted });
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
    const one = [["Move past studies into one library", 0.6], ["Test AI against people", 0.4], ["Legal, privacy, contract reviews", 0.3], ["Training all 24", 0.2]];
    one.forEach(([t, v], i) => {
      const y = 2.1 + i * 0.5;
      txt(s, t, { x, y, w: 2.8, h: 0.35, fontSize: 11.5, ...muted, valign: "middle" });
      bar(s, x + 2.85, y + 0.08, 1.7 * v / 0.6, 0.2, INK, 60);
      txt(s, "$" + v.toFixed(1) + "M", { x: x + 2.95 + 1.7 * v / 0.6, y, w: 0.7, h: 0.35, fontSize: 11, valign: "middle", ...ink });
    });
    rule(s, x, 4.3, w);
    txt(s, "What we ask the CFO", { x, y: 4.4, w, h: 0.35, fontSize: 13.5, bold: true, ...berry });
    txt(s, [
      br("Judge us on spending at month 12."),
      br("Fund the $1.5M from year-one savings."),
      p("Check in every quarter. Real-customer checks are cut last."),
    ], { x, y: 4.78, w, h: 1.0, fontSize: 12, ...muted, paraSpaceAfter: 3 });
    txt(s, [b("If she needs 40% in cash this year: ", { color: INK }), p("closing the $3.4M gap means no new in-depth studies for a year, and no AI testing, study library or training. That cuts too deep.")],
      { x, y: 5.8, w, h: 0.85, fontSize: 10.5, ...muted });
    source(s, "Year-one cash: $11.5M running spend + $1.5M one-time = $13.0M. Assumes Luma can order fewer studies before contracts renew. If not, Q1 cuts slip a quarter (+$0.65M).");
  }

  // ---------------------------------------------------------------- 4-9. Three problems, each a problem slide then a solution slide
  const GREY = "F2F2F2";
  const TRACK = ["Too late", "AI blind spots", "Money and data leak out"];
  // Section tracker, top right: where we are among the three problems.
  const tracker = (s, i) => {
    const runs = [];
    TRACK.forEach((t, j) => {
      runs.push(p(t, j === i ? { bold: true, color: BERRY } : { color: INK, transparency: 55 }));
      if (j < TRACK.length - 1) runs.push(p("     ", {}));
    });
    txt(s, runs, { x: L + 4, y: 0.14, w: CW - 4, h: 0.22, fontSize: 9.5, align: "right" });
  };
  // Takeaway line: thin accent bar, no filled banner.
  const takeaway = (s, text, y = 6.1) => {
    bar(s, L, y, 0.07, 0.55, BERRY);
    txt(s, text, { x: L + 0.3, y, w: CW - 0.3, h: 0.55, fontFace: H, fontSize: 15.5, valign: "middle", ...ink });
  };
  // Right column of a problem slide: the customer's view, then the causes.
  const voice = (s, quote, who, why) => {
    const x = 8.05, w = RIGHT - x;
    box(s, x, 1.6, w, 1.7, { fill: { color: GREY } });
    txt(s, "“" + quote + "”", { x: x + 0.25, y: 1.8, w: w - 0.5, h: 1.1, fontSize: 13.5, ...ink, lineSpacingMultiple: 1.08 });
    txt(s, who, { x: x + 0.25, y: 2.97, w: w - 0.5, h: 0.25, fontSize: 10, ...faint });
    txt(s, "Why it happens", { x, y: 3.6, w, h: 0.3, fontSize: 13, bold: true });
    why.forEach((t, i) => {
      const y = 3.98 + i * 0.62;
      rule(s, x, y, w);
      txt(s, t, { x, y, w, h: 0.62, fontSize: 11.5, valign: "middle", ...muted });
    });
    rule(s, x, 3.98 + why.length * 0.62, w);
  };
  // Solution slide: one table of actions, then three result numbers.
  const plan = (s, rows, kpis, rowH = 0.6) => {
    const hdr = (t) => ({ text: t, options: { bold: true, color: INK, transparency: 0 } });
    // How Luma gets it: the sourcing choice, with the reason for it underneath.
    const WHY = {
      "Buy": "Vendors improve faster", "Own": "Competitors can’t copy it", "Partner": "Craft Luma can’t staff",
      "Build later": "Only if it passes a test", "Rule": "A process, not a tool", "Contract": "Renewals give leverage",
      "Buy, stop": "Faster than shadow AI", "Team": "Judgment stays in house",
    };
    const how = (t) => ({ text: [
      { text: t, options: { bold: true, color: BERRY, breakLine: true } },
      { text: WHY[t], options: { fontSize: 10.5, color: "6B6B6B" } },
    ] });
    table(s, [[hdr("What we do"), hdr("How Luma gets it"), hdr("Cost a year"), hdr("Ready by")], ...rows.map(r => [r[0], how(r[1]), r[2], r[3]])],
      { x: L, y: 1.55, w: CW, colW: [6.2, 1.8, 1.95, 2.18], fontSize: 12.5, rowH });
    const kw = CW / 3, ky = 1.55 + (rows.length + 1) * rowH + 0.4;
    kpis.forEach(([num, cap], i) => {
      const x = L + i * kw;
      if (i > 0) s.addShape(pres.shapes.LINE, { x, y: ky, w: 0, h: 1.35, line: { color: INK, transparency: 80, width: 0.75 } });
      big(s, num, { x: x + 0.2, y: ky, w: kw - 0.4, h: 0.7, fontSize: 34, align: "center", ...(i === 0 ? ink : berry) });
      txt(s, cap, { x: x + 0.35, y: ky + 0.72, w: kw - 0.7, h: 0.6, fontSize: 12, align: "center", ...muted });
    });
  };

  // ---------------------------------------------------------------- 4. Problem 1: too late
  {
    const s = slide();
    tracker(s, 0);
    title(s, "Luma hears what customers want months after they move on: Glow Drops missed its forecast by $24M");
    // timeline, months relative to launch
    const x0 = L + 0.15, x1 = L + 6.75, y = 2.55, m = (v) => x0 + (v + 9) / 10 * (x1 - x0);
    txt(s, "Glow Drops, from concept test to launch", { x: L, y: 1.6, w: 6.8, h: 0.3, fontSize: 13, bold: true });
    s.addShape(pres.shapes.LINE, { x: x0, y, w: x1 - x0, h: 0, line: { color: INK, width: 1.25, transparency: 30 } });
    const ev = [
      [-9, "Concept tested", "up", INK],
      [-5, "Interest in ingredients and routines shifts on social", "down", BERRY],
      [-2, "Indie rival launches into the shift", "up", BERRY],
      [0, "Glow Drops launches on the old read", "down", INK],
    ];
    ev.forEach(([v, t, dir, c]) => {
      const cx = m(v);
      s.addShape(pres.shapes.OVAL, { x: cx - 0.09, y: y - 0.09, w: 0.18, h: 0.18, fill: { color: c }, line: { color: BG, width: 1.5 } });
      const al = v === -9 ? "left" : v === 0 ? "right" : "center";
      const lx = al === "left" ? cx - 0.09 : al === "right" ? cx + 0.09 - 2.2 : cx - 1.1;
      txt(s, t, { x: lx, y: dir === "up" ? y - 0.66 : y + 0.16, w: 2.2, h: 0.5, fontSize: 11, align: al, valign: dir === "up" ? "bottom" : "top", ...(c === BERRY ? berry : ink) });
    });
    // 9-month bracket
    const by = 3.35;
    s.addShape(pres.shapes.LINE, { x: m(-9), y: by, w: m(0) - m(-9), h: 0, line: { color: INK, width: 0.75, transparency: 50, beginArrowType: "arrow", endArrowType: "arrow" } });
    txt(s, "9 months, no re-check", { x: m(-9), y: by + 0.05, w: m(0) - m(-9), h: 0.25, fontSize: 11, align: "center", ...faint });

    // forecast vs actual, to scale
    txt(s, "First-year sales, $M", { x: L, y: 3.95, w: 6.8, h: 0.3, fontSize: 13, bold: true });
    const bx = L + 1.3, sc = 5.3 / 40;
    [["Forecast", 40], ["Actual", 16]].forEach(([lab, v], i) => {
      const yy = 4.35 + i * 0.6;
      txt(s, lab, { x: L, y: yy, w: 1.2, h: 0.4, fontSize: 12, valign: "middle", ...muted });
      bar(s, bx, yy + 0.04, v * sc, 0.32, INK, i === 0 ? 75 : 0);
      txt(s, "$" + v, { x: bx + v * sc - 0.75, y: yy, w: 0.65, h: 0.4, fontSize: 12, bold: true, align: "right", valign: "middle", color: i === 0 ? INK : BG });
      if (i === 1) {
        s.addShape(pres.shapes.RECTANGLE, { x: bx + v * sc, y: yy + 0.04, w: 24 * sc, h: 0.32, fill: { color: BG }, line: { color: BERRY, width: 1, dashType: "dash" } });
        txt(s, "−$24 missed", { x: bx + v * sc, y: yy, w: 24 * sc, h: 0.4, fontSize: 12, bold: true, align: "center", valign: "middle", ...berry });
      }
    });
    txt(s, "= $16.8M of gross profit, 2.6 years of the CFO’s $6.4M yearly saving", { x: L, y: 5.55, w: 6.9, h: 0.3, fontSize: 12, ...ink });

    voice(s, "My feed moved to gentle routines last spring, so I bought the indie serum built for that. By the time Glow Drops came out it felt like last year’s product.",
      "Maya, 22. Illustrative customer built from the brief",
      ["Studies take 6 to 10 weeks. Findings arrive after the decision.", "The concept was tested once, 9 months before launch.", "No one at Luma reads posts and reviews every week. The indie rival did."]);
    takeaway(s, "The shift was public months before launch. Luma had no one reading it.");
    source(s, "Assumptions: $40M first-year forecast (~2% of revenue), ~70% gross margin (Estée Lauder FY2025: 74%). Timing of the shift is illustrative.");
  }

  // ---------------------------------------------------------------- 5. Solution 1
  {
    const s = slide();
    tracker(s, 0);
    title(s, "Read customers every week, and re-check every concept with real people before it launches");
    plan(s, [
      ["Social and store trend data. A 3-person team reads it and sends brand teams a weekly summary", "Buy", "$0.25M", "Day 60"],
      ["A review-reading tool that shows the real comments behind every finding", "Buy", "$0.2M", "Day 60"],
      ["No launch on a concept test older than 6 months. A flagged shift gets a 2-week retest with real customers", "Rule", "None", "Day 90"],
      ["The innovation team’s trend tool, only if a test on past data shows it would have spotted the Glow Drops shift 3+ months early", "Build later", "Up to $0.5M", "Month 9, if it passes"],
    ], [
      ["$0.45M", "a year, inside the $9.6M. Pays back if it prevents 3% of one Glow Drops miss"],
      ["8 → 2 weeks", "research time per launch by month 18"],
      ["±20%", "forecast miss on a launch by month 18, down from 60%"],
    ], 0.68);
    source(s, "Feeds and review analytics start on public, non-customer data, so they need no customer-data approval in the first 90 days.");
  }

  // ---------------------------------------------------------------- 6. Problem 2: AI blind to growth segments
  {
    const s = slide();
    tracker(s, 1);
    title(s, "The cheap AI answer is wrong for exactly the customers Luma needs to grow");
    txt(s, "AI pilot: AI-simulated shoppers vs the real survey", { x: L, y: 1.6, w: 6.9, h: 0.3, fontSize: 13, bold: true });
    const rows = [
      ["All 12 concepts", "Ranking matched on 9 of 12", true],
      ["Gen Z shoppers", "Missed badly", false],
      ["Deeper skin tones", "Did not reflect their shade preferences", false],
      ["Premium products", "Over-predicted who would buy", false],
    ];
    rows.forEach(([seg, res, ok], i) => {
      const y = 1.98 + i * 0.48;
      rule(s, L, y, 6.9);
      txt(s, ok ? "✓" : "✕", { x: L, y: y + 0.04, w: 0.3, h: 0.4, fontSize: 14, bold: true, valign: "middle", ...(ok ? faint : berry) });
      txt(s, seg, { x: L + 0.4, y: y + 0.04, w: 2.2, h: 0.4, fontSize: 12.5, bold: true, valign: "middle" });
      txt(s, res, { x: L + 2.7, y: y + 0.04, w: 4.2, h: 0.4, fontSize: 12.5, valign: "middle", ...muted });
    });
    rule(s, L, 1.98 + 4 * 0.48, 6.9);
    txt(s, "A segment is a group of customers who buy for different reasons. Gen Z, deeper skin tones and premium are Luma’s growth segments.",
      { x: L, y: 3.98, w: 6.9, h: 0.5, fontSize: 11, ...faint });

    txt(s, "Replacing real shoppers with AI in these segments, $M", { x: L, y: 4.6, w: 6.9, h: 0.3, fontSize: 13, bold: true });
    const bx = L + 2.9, sc = 3.2 / 16.8;
    [["Saved a year", 0.3, INK], ["One launch that misses like Glow Drops", 16.8, BERRY]].forEach(([lab, v, c], i) => {
      const yy = 4.95 + i * 0.5;
      txt(s, lab, { x: L, y: yy, w: 2.8, h: 0.42, fontSize: 11.5, valign: "middle", ...muted });
      bar(s, bx, yy + 0.07, Math.max(v * sc, 0.04), 0.28, c);
      txt(s, "$" + v, { x: bx + Math.max(v * sc, 0.04) + 0.1, y: yy, w: 0.9, h: 0.42, fontSize: 12, bold: true, valign: "middle", color: c });
    });

    voice(s, "Most foundations turn ashy on me, so I check a brand’s deepest shades before I follow it. If they get it wrong, I buy somewhere else and tell my followers why.",
      "Amara, 24. Illustrative customer built from the brief",
      ["AI learns from the past, so it misses new tastes, and Gen Z’s move fastest.", "It pulls small groups toward the average, so deeper tones disappear.", "Off-the-shelf tools have none of Luma’s own customer data."]);
    takeaway(s, "AI is right where Luma already knows the answer, and wrong where its growth is.");
    source(s, "Pilot results from the case brief, reported there as separate findings. Li, Li and Qiu (2025); Kim et al. (2025).");
  }

  // ---------------------------------------------------------------- 7. Solution 2
  {
    const s = slide();
    tracker(s, 1);
    title(s, "Own a panel of the customers AI gets wrong, and let AI answer alone only where it has proven itself");
    plan(s, [
      ["Luma Circle: 10,000 shoppers who signed up, 40% not yet customers, all skin tones and ages. Answers in 48 hours", "Own", "$0.4M", "2,000 by day 90\n10,000 by month 9"],
      ["Run AI and real customers on the same 8 studies. AI answers alone only once it matches people 85% of the time in every customer group", "Rule", "$0.4M once", "Month 12"],
      ["Forecast Ledger: every method, AI, agency or human, logs its prediction before launch and is scored against real results", "Own", "None", "Day 90"],
      ["Human interviewers for confidence, identity and shade, the topics the AI interviewer missed", "Partner", "In agency spend", "Month 6"],
      ["Circle answers train Luma’s AI shoppers on these groups. Bain saw ~90% accuracy when AI used a company’s own data", "Own", "None", "Month 12 on"],
    ], [
      ["$0 net", "The Circle replaces $0.3M of bought survey panels and $0.1M of rewards"],
      ["48 hours", "for a real answer on any Gen Z, shade or premium question"],
      ["75% → 85%", "match with real customers AI needs in every group before it answers alone"],
    ], 0.62);
    source(s, "Skin tone is sensitive data under GDPR, so legal approves consent before the first invite. Bain, “Synthetic Customers Earn Their Stripes.” Monk Skin Tone Scale.");
  }

  // ---------------------------------------------------------------- 8. Problem 3: money and data leak out
  {
    const s = slide();
    tracker(s, 2);
    title(s, "Most of the budget buys agency reports that arrive late, go unused, and stay on agency drives");
    txt(s, "Insights budget today, $16.0M a year", { x: L, y: 1.6, w: 6.9, h: 0.3, fontSize: 13, bold: true });
    const parts = [["Agencies", 9.4, BERRY, 0], ["24 people", 4.1, INK, 35], ["Data", 1.6, INK, 60], ["Other", 0.9, INK, 80]];
    let x = L; const sc = 6.9 / 16;
    parts.forEach(([lab, v, c, tr]) => {
      bar(s, x, 2.0, v * sc - 0.03, 0.62, c, tr);
      x += v * sc;
    });
    // legend row: one swatch and label per part, evenly spaced
    const lw4 = 6.9 / 4;
    parts.forEach(([lab, v, c, tr], i) => {
      const lx = L + i * lw4;
      bar(s, lx, 2.8, 0.16, 0.16, c, tr);
      txt(s, [b(lab + " "), p("$" + v + "M")], { x: lx + 0.24, y: 2.74, w: lw4 - 0.3, h: 0.28, fontSize: 11.5, valign: "middle", ...ink });
    });
    txt(s, "59% of the budget goes to three agencies.", { x: L, y: 3.15, w: 6.9, h: 0.3, fontSize: 12, ...muted });

    const stats = [["6–10 weeks", "per study, so leaders decide first"], ["~11 of 50", "in-depth studies that no one owns, ~$1.0M a year"], ["3 of 3", "agency contracts renew within 12 months"]];
    const sw = 6.9 / 3;
    stats.forEach(([num, cap], i) => {
      const sx = L + i * sw;
      rule(s, sx, 3.75, sw - 0.25);
      big(s, num, { x: sx, y: 3.85, w: sw - 0.2, h: 0.55, fontSize: 26, ...(i === 0 ? ink : berry) });
      txt(s, cap, { x: sx, y: 4.42, w: sw - 0.25, h: 0.7, fontSize: 11.5, ...muted });
    });
    txt(s, "If customer data leaks into a public chatbot, the GDPR fine ceiling is $72M, 4% of revenue.", { x: L, y: 5.4, w: 6.9, h: 0.45, fontSize: 12, ...ink });

    voice(s, "My pricing call is Friday and the agency study lands in 8 weeks. So I pasted 2,000 customer reviews into a free chatbot.",
      "A Luma brand manager. Illustrative, built from the brief",
      ["Recordings and notes sit with agencies, not in one system Luma owns.", "Insights is seen as a report factory, so leaders go around it.", "Nothing stops customer data going into unapproved AI tools."]);
    takeaway(s, "Money and customer data both leak out of Luma. The three renewals are the window to fix it.");
    source(s, "Assumptions: ~50 qual projects at ~$90k, ~11 with no decision owner. GDPR Art. 83(5). 57% of employees put confidential data into public AI (TELUS Digital 2025).");
  }

  // ---------------------------------------------------------------- 9. Solution 3
  {
    const s = slide();
    tracker(s, 2);
    title(s, "Use the renewals to go from three agencies to two, take Luma’s data back, and put insight in the room");
    plan(s, [
      ["At each renewal, every agency runs its AI on a past study with a known result. The best two stay", "Partner", "$9.4M → $3.0M", "Months 3, 6, 10"],
      ["New contracts: Luma’s data back in 30 days, agencies disclose their AI use and its accuracy for each customer group, no training on Luma data, AI work 30% cheaper", "Contract", "None", "Each renewal"],
      ["One library Luma owns, with every past study and recording, searchable by approved AI", "Own", "$0.15M, $0.6M once", "Month 9"],
      ["One approved AI research tool for ~30 researchers, in a walled-off space. No customer data in free chatbots", "Buy, stop", "$0.4M", "Day 30"],
      ["8 of the 24 become insight leads with a seat in every launch and pricing decision", "Team", "No layoffs", "Month 6"],
    ], [
      ["−$6.4M", "a year on agencies by month 12, the core of the CFO’s target"],
      ["30% → 95%", "of launch and pricing calls get insight first (30% is our estimate)"],
      ["Zero", "customer records in unapproved AI tools"],
    ], 0.55);
    source(s, "Skills: train all 24, borrow one analyst from the central data team, data-science partner on retainer. No new hires.");
  }

  // ---------------------------------------------------------------- 10. Roadmap, gates and risks
  {
    const s = slide();
    title(s, "One 18-month plan for all three problems, gated at every step");
    const hdr = (t) => ({ text: t, options: { bold: true, color: INK, transparency: 0 } });
    table(s, [
      ["", hdr("Days 1–90"), hdr("Months 4–12"), hdr("Months 13–18")],
      ["Too late", "Trend data and review tool on public data. Weekly summary live", "No launch on a test older than 6 months. Trend tool tested on past data, built from month 9 only if it passes", "Full study in 2 weeks. Forecast error within ±20%"],
      ["AI blind spots", "Consent and privacy review. First 2,000 Circle members. Forecast Ledger live", "10,000 members by month 9. AI tested against people on 8 studies", "AI approved or refused for each customer group"],
      ["Money and data leak out", "AI rules and a walled-off space by day 30. First contract renewed on new terms", "Last two renewals, three agencies to two. Study library live by month 9", "Insight before 95% of launch and pricing calls"],
      [{ text: "Yearly spending", options: { color: BERRY } }, { text: "$14.0M", options: { bold: true } }, { text: "$12.0M → $10.4M → $9.6M", options: { bold: true } }, { text: "Hold $9.6M", options: { bold: true, color: BERRY } }],
    ], { x: L, y: 1.5, w: CW, colW: [2.5, 3.2, 3.3, 3.13], fontSize: 12, rowH: 0.6, boldFirst: true, align: ["left", "left", "left", "left"] });
    txt(s, [b("Checks  ", { color: BERRY }), p("Month 3: no customer data leaks.   Month 9: study library and legal approval, or no build.   Month 12: spending at $9.6M a year.")],
      { x: L, y: 4.85, w: CW, h: 0.3, fontSize: 12.5, ...ink });

    txt(s, "Five risks we manage from day one", { x: L, y: 5.3, w: CW, h: 0.35, fontSize: 13.5, bold: true });
    const risks = [
      ["Data in free AI tools", "Walled-off AI space by day 30"],
      ["Over-trusted AI", "AI must pass tests. Real customers for big calls"],
      ["Data stuck at agencies", "Data back in every new contract"],
      ["Team bypassed", "48-hour answers, leads in decisions"],
      ["Savings fall short", "Buy fewer studies first, never cut real-customer checks"],
    ];
    const gap = 0.2, rw = (CW - gap * 4) / 5;
    risks.forEach(([k2, v], i) => {
      const x = L + i * (rw + gap);
      rule(s, x, 5.7, rw, { color: BERRY, transparency: 0, width: 1.25 });
      txt(s, k2, { x, y: 5.8, w: rw, h: 0.3, fontSize: 13, bold: true });
      txt(s, v, { x, y: 6.13, w: rw, h: 0.65, fontSize: 12, ...muted });
    });
    source(s, "Sponsors: CFO and CMO. Owner: Head of Insights. AI approvals by the Head of Insights and Legal, reported to the CFO each quarter.");
  }
};
