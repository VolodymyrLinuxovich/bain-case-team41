// Team 41 deck for the BCEC x HBSA Bain case (Luma Beauty).
// Usage: node deck/build.cjs [out.pptx]   then   ./deck/render.sh (Keynote export to PDF and PNGs)
// All dollar figures come from model/budget.py. Change the model first, then the slide.
// Anonymous submission: no names anywhere, author metadata is "Team 41".
const pptxgen = require("pptxgenjs");

const OUT = process.argv[2] || __dirname + "/../out/Team 41 - Luma.pptx";
const BG = "FFFFFF", INK = "161616", BERRY = "8E2C48";
const H = "Helvetica Neue Medium", B = "Helvetica Neue";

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
  s.addText(text, { x: L, y: 0.38, w: CW, h: 0.95, fontFace: H, fontSize: 24, ...ink, valign: "top", margin: 0, lineSpacingMultiple: 0.98, ...o });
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
  // Full light grid, grey header row, first column left, the rest centered unless `align` says otherwise.
  const { header = true, fontSize = 10.5, colW, align, ...rest } = o;
  const line = { pt: 0.75, color: "D4D4D4" };
  const data = rows.map((r, i) => r.map((c, j) => {
    const cell = typeof c === "string" ? { text: c } : c;
    const isHead = header && i === 0;
    return {
      text: cell.text,
      options: {
        fontFace: B, fontSize: isHead ? fontSize - 0.5 : fontSize, color: INK,
        bold: isHead || (j === 0 && !!o.boldFirst),
        align: isHead ? "center" : align ? align[j] : (j === 0 ? "left" : "center"),
        valign: "middle", margin: [5, 9, 5, 9],
        fill: { color: isHead ? "F2F2F2" : "FFFFFF" },
        border: [line, line, line, line],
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
  s.addText([br("From report factory"), p("to customer truth desk", { color: BERRY })],
    { x: L, y: 2.1, w: 11.5, h: 2.0, fontFace: H, fontSize: 50, ...ink, margin: 0, lineSpacingMultiple: 1.0, valign: "top" });
  txt(s, "How Luma Beauty should generate, interpret and act on customer intelligence in the age of AI",
    { x: L, y: 4.35, w: 11.8, h: 0.5, fontSize: 17, ...muted });
  rule(s, L, 5.3, 1.2, { color: BERRY, transparency: 0, width: 1.5 });
  txt(s, "BCEC x HBSA Bain & Company Case Competition", { x: L, y: 5.5, w: 10, h: 0.4, fontSize: 12, ...faint });
}

// Content slides 1-10 live in slides.cjs.
require("./slides.cjs")({ pres, slide, title, txt, rule, source, b, p, br, table, L, CW, H, B, INK, BERRY, BG, ink, muted, faint, berry });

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
    txt(s, t, { x, y: y + 0.55, w: 5.9, h: 1.75, fontSize: 13, ...muted });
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
