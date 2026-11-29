<div align="center">

# From report factory to customer truth desk

**How should a beauty brand use AI to understand its customers when the CFO is cutting the research budget by 40%?**
Luma's insights team becomes its **customer truth desk**. **AI does the volume, the team owns the judgment.** Luma
recruits the customers AI gets wrong into **Luma Circle**, an owned panel balanced by skin tone and age, and scores
every method, AI, agency or human, on a **Forecast Ledger** against real launches. Only proven methods answer.

<br/>

![Case](https://img.shields.io/badge/Bain_%26_Company_case-8E2C48?style=for-the-badge)
![Python](https://img.shields.io/badge/Python_budget_model-3776AB?style=for-the-badge&logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/pptxgenjs_deck-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Keynote](https://img.shields.io/badge/Keynote_export-1B1B18?style=for-the-badge&logo=apple&logoColor=white)

<br/>

<img src="docs/hero.png" alt="Point of view slide: Luma's insights team should become its customer truth desk" width="760">

<br/>

</div>

---

**Competition:** BCEC x HBSA Bain & Company Case Competition, UC Berkeley<br/>
**Case:** The Luma Challenge: Reimagining Customer Insights<br/>
**Questions:** the CFO conversation, making it stick, and sourcing the capability<br/>
**Team:** Team 41<br/>
**Deck:** [`out/Team 41 - Luma.pdf`](out/Team%2041%20-%20Luma.pdf), 10 slides plus title, AI disclosure and references

| Slide | What you'll find |
|------|------------------|
| 1 | Point of view: the customer truth desk, and what Luma should not do |
| 2 | The CFO math: with no layoffs, 40% of the budget is 54% of everything else |
| 3 | When savings land: $9.6M run-rate by month 12, $1.5M one-time cost |
| 4 | Problem 1: Luma hears customers months late ($24M of Glow Drops sales missed) |
| 5 | Solution 1: read customers weekly, re-check every concept before launch |
| 6 | Problem 2: the cheap AI answer is wrong for Gen Z, deeper skin tones and premium |
| 7 | Solution 2: Luma Circle, and AI licensed segment by segment |
| 8 | Problem 3: agency reports arrive late, go unused, and the data stays with agencies |
| 9 | Solution 3: three agencies to two, Luma's data back, insight in the room |
| 10 | One 18-month plan, gates and the five risks |

---

## The idea

The pilot looked like a win: synthetic respondents matched **9 of 12** concepts. But it failed on **Gen Z,
deeper skin tones and premium**, exactly where Luma's growth is. Synthetic customers are **stale by construction**
(they learn from the past) and **pulled to the average** (they flatten minority groups). So:

- **AI answers** only where customers are stable and well represented in its training data.
- **Luma Circle** answers for everyone else in 48 hours, with real customers who opted in.
- **The Forecast Ledger** decides which methods have earned the right to answer.

## The numbers

| | Today | Month 12 |
|------|------|------|
| Insights team, 24 people (no layoffs) | $4.1M | $4.1M |
| Agencies | $9.4M | $3.0M |
| Luma Circle, AI tools, repository, partner, privacy | | $1.8M |
| Data feeds and other | $2.5M | $0.7M |
| **Total** | **$16.0M** | **$9.6M** |

Year-one cash is $13.0M (19% below today) because of $1.5M one-time cost and renewals at months 3, 6 and 10.
Every figure comes from [`model/budget.py`](model/budget.py), which asserts the totals. Every assumption and its source
is in [`research/sources.md`](research/sources.md).

## Repo

| Path | What it is |
|------|------------|
| [`case/luma-case-brief.pdf`](case/luma-case-brief.pdf) | The case brief and judging rubric |
| [`deck/build.cjs`](deck/build.cjs), [`deck/slides.cjs`](deck/slides.cjs) | The deck, built with pptxgenjs |
| [`model/budget.py`](model/budget.py) | Budget model and savings bridge |
| [`research/sources.md`](research/sources.md) | Outside research and assumptions |
| [`docs/script.md`](docs/script.md) | 10-minute talk for 2 speakers |
| [`docs/qa-prep.md`](docs/qa-prep.md) | 25 hardest judge questions with answers |
| [`docs/judge-review.md`](docs/judge-review.md) | Our deck scored against the rubric |

## Build

```
cd deck && npm install && cd ..
python3 model/budget.py
node deck/build.cjs "$PWD/out/Team 41 - Luma.pptx"
./deck/render.sh   # Keynote open; writes the PDF, scrubs its metadata to "Team 41", and renders out/png/
```

## Dates

| What | When |
|------|------|
| Submission | Sun Nov 29, 11:59pm PT |
| Finalists (top 5) | Dec 1 |
| Live final, Chou N100 at Haas | Dec 3, 6 to 8pm, 10 min talk + 5 min Q&A |
