# Bain case Team 41: round 3 for Mert

Vova closed four gaps in the deck (already on `main`). The Q&A prep doesn't cover them yet, and two numbers need a stress test. Open your own PR this time. Please finish by **Sun 3pm PT** so Vova can merge and submit.

Paste everything below the line into Claude Code from inside the repo.

---

We're Team 41 in the BCEC x HBSA Bain case competition. Read `case/luma-case-brief.pdf`, `docs/script.md` and `docs/qa-prep.md`.

## Setup

```
git checkout main
git pull
git checkout -b mert-round3
python3 model/budget.py
```

## What changed on main

1. **The rival.** The brief says a competitor halved its product development cycle with always-on AI. Slide 2 and the first KPI tile on slide 11 now answer it: research time per launch goes from 8 weeks to 2.
2. **Luma Circle is 40% non-customers**, recruited through creators and social commerce, because the growth customers buy indie brands today.
3. **CFO plan B** (slide 4): if she insists on 40% in year-one cash, the gap is $3.4M. Closing it means freezing new qual for two quarters and skipping the parallel runs and the repository.
4. **Owners and decision rights** (slides 8 and 9): the CFO and CMO sponsor the plan, the Head of Insights owns it, and the Head of Insights and Legal approve AI licenses.

## Task

1. **Q&A prep.** Add at least 8 hard questions to `docs/qa-prep.md`, with short spoken answers that match the deck:
   - How do you match a rival that halved its cycle when Luma has no engineers?
   - How do you recruit non-customers who don't like Luma? What do you pay them?
   - The CFO says no to run-rate. What exactly do you cut first?
   - Who can veto an AI license, and what happens when marketing disagrees?
   - A launch fails because of pricing or distribution, not research. Does the Forecast Ledger blame research? Answer: score what research predicts (purchase intent, early trial among real customers), with sales only as a check.
   - Marketers still want fast AI answers. Do they go back to free chatbots?
   - The qual team hears "AI does the volume". Why would they buy in?
   - Isn't an owned panel just what every beauty brand already has?
   Say who answers each one: Vova takes money questions, Mert takes AI, Luma Circle, Ledger, legal and team.
2. **Stress-test the panel cost.** Recruiting non-customers likely needs cash incentives, not only product. Check whether $0.4M a year still covers 10,000 members at 40% non-customers. Write the math in `research/sources.md`. If it doesn't fit, propose the smallest change in `model/budget.py` that keeps the total at $9.6M, and make `python3 model/budget.py` pass.
3. **Check the script.** Read `docs/script.md` out loud against a timer. If it runs over 10 minutes after the new lines, cut words, not ideas. Note the real time at the top.
4. **Don't touch the slide layout.** If a number on a slide changes because of task 2, change only that number in `deck/slides.cjs`. Vova re-exports on his Mac.
5. Commit under your own name with your GitHub-linked email. End every commit message with a blank line and:
   `Co-authored-by: Volodymyr Borysenko <86121045+VolodymyrLinuxovich@users.noreply.github.com>`
6. Push and open a PR to `main` titled "Round 3: Q&A for the new gaps, panel cost check, script timing".

---

## Part 2 (you, as a person)

Practice your half once more with a timer. Send Vova the one question you'd least like to get.
