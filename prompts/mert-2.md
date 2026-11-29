# Bain case Team 41: round 2 for Mert

The deck got a big redesign in PR #3 (branch `lean-deck`). Every slide now has one visual and about half the text. Your script and Q&A prep still describe the old slides, so they need to catch up. You push this as a commit **onto PR #3** (not a new PR). Please be done by **Sun 4pm PT** so Vova can merge and submit.

Paste everything below the line into Claude Code from inside the repo.

---

We're Team 41 in the BCEC x HBSA Bain case competition. Read `case/luma-case-brief.pdf`, then the PR description of PR #3.

## Setup

```
git fetch origin
git checkout lean-deck
git pull
cd deck && npm install && cd ..
python3 model/budget.py
```

The content slides are in `deck/slides.cjs`. The title, AI disclosure and references are in `deck/build.cjs`. You don't have Inter or Newsreader, so Keynote renders in Helvetica. Don't commit `out/`. Vova re-exports on his Mac.

## Task

1. Read every slide in `deck/slides.cjs`. Write down what each one now says and shows: the waterfall on 2, the risk bars on 4, the sourcing board on 5, the Gantt on 9, the KPI tiles on 10.
2. Rewrite `docs/script.md` to match the new slides. It's still 10 minutes for 2 speakers: Vova does title and slides 1 to 5, Mert does 6 to 10. The slides carry less text now, so the script has to say the detail out loud: why 54%, why agencies fall 68%, the Glow Drops replay, how Luma Circle consent works. Use short spoken sentences, with timings and handoffs.
3. Update `docs/qa-prep.md`. Keep the 25 questions. Fix any answer that points at text that is no longer on a slide, and say where the detail now lives (the script, `research/sources.md` or `model/budget.py`).
4. Check the new slides against the brief's constraints and against `model/budget.py`. If a number on a slide disagrees with the model, fix the slide in `deck/slides.cjs`. Don't add text back onto slides.
5. Commit under your own name, on the `lean-deck` branch, and push. Make sure your git email is one linked to your GitHub account (`git config user.email`), or the commit won't count as yours. Do not add any Co-authored-by trailer this time.
6. Comment on PR #3 with a short list of what you changed.

---

## Part 2 (you, as a person)

Practice your 5 minutes out loud once with a timer. Tell Vova the hardest question you think judges will ask you.
