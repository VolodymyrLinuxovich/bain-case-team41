# Bain case (Team 41): your part, Mert

Due: deck submitted **Sun Nov 29, 11:59pm PT** (Vova submits the form). Please push your PR by **Sun 6pm PT** so there is time to merge and re-export.

Clone the repo, then paste everything below the line into Claude Code from inside it. Part 2 at the bottom is for you as a person.

---

You are helping Team 41 in the BCEC x HBSA Bain & Company case competition. The case is in `case/luma-case-brief.pdf`. Read all of it first, especially the judging rubric on pages 5 to 7.

## What exists

- `deck/build.cjs` builds the deck with pptxgenjs: 10 content slides plus title, AI disclosure and references. Max 10 content slides. Do not add more.
- `model/budget.py` is the budget model. Every dollar figure in the deck comes from it. If you change a number, change the model first, run `python3 model/budget.py` (it asserts the totals), then update every slide that uses it.
- `deck/render.sh` exports PDF and PNGs through Keynote (open Keynote first). Build: `cd deck && npm install && cd .. && node deck/build.cjs "$PWD/out/Team 41 - Luma.pptx" && ./deck/render.sh`
- `research/sources.md` lists outside sources.

Our point of view: the insights team becomes Luma's "customer truth desk". AI does the volume, the team owns the judgment. Chosen optional question: sourcing the capability. Three ideas make us different from other teams. Keep them, sharpen them, never water them down:

- **Luma Circle.** Don't simulate the customers AI gets wrong, recruit them. An owned, opt-in panel of Luma customers, balanced by skin tone (10-point Monk scale) and age, with Gen Z creators, answering in 48 hours. $0.4M a year, funded by cutting bought agency samples.
- **Forecast Ledger.** Rule: calibrate before you cut. Every method, AI, agency or human, logs its predictions and is scored against real launch results. Only proven methods answer.
- **The AI trust map (slide 8).** A 2x2 of stable vs fast-changing customers and well vs poorly represented in AI's training data. AI answers only in the stable, well-represented box, and every pilot miss fell outside it. Synthetic respondents are stale by construction and pull minority groups to the average.

Assumptions and their basis are in `research/sources.md`. Judges will push on them, so check each one.

## Task

1. **Judge it.** Score the current deck as a Bain judge against the 5 rubric criteria. Write `docs/judge-review.md`: a score per criterion, the 10 weakest points, and anything that contradicts the brief's constraints (budget, legal, data, skills, agencies, no layoffs, limited hiring).
2. **Fix the top problems** in `deck/build.cjs` and `model/budget.py`. Keep the point of view and the structure. Be concrete. Do not add jargon or filler. Check numbers stay consistent across slides 3, 4, 5 and 11.
3. **Anonymity check.** No names, emails, majors or photos anywhere in the deck or file metadata. Only "Team 41".
4. **Q&A prep** for the live final (Dec 3, 5 minutes of judge Q&A): write `docs/qa-prep.md` with the 25 hardest questions judges could ask (CFO pushback on the 40%, why not build, why trust synthetic data at all, what if legal takes 6 months, what if an agency refuses the terms, how Luma Circle avoids only hearing from fans, whether $0.4M is enough for the panel, how the Forecast Ledger handles launches that fail for non-research reasons) and a short answer for each that matches the deck.
5. **Speaker script**: `docs/script.md`, 10 minutes total, split across 2 speakers (Vova and Mert, about 5 minutes each), about 1 minute per slide, with timings and clean handoffs. Both of us answer judge questions, so the Q&A prep should say who takes which kind of question.
6. Render, look at every PNG in `out/png/` and fix any overflow or overlap.
7. Branch `mert-review`, commits under your own name, push, open a PR to `main` with a short summary of what you changed and why. End every commit message with a blank line and this trailer:
   `Co-authored-by: Volodymyr Borysenko <86121045+VolodymyrLinuxovich@users.noreply.github.com>`

---

## Part 2 (you, as a person)

Read the deck end to end as if you were the CFO. Tell Vova the one slide you would attack first. It is just the two of us now, so pick the half of the talk you want to own.
