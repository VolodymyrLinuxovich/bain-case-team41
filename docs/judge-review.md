# Judge review: Team 41 deck (main @ 219af24)

Scored as a Bain judge against the rubric on pages 5 to 7 of the brief. "Before" is the deck on `main` when this review started. "After" is this branch.

## Scores

| Criterion | Before | After (target) | Why |
| --- | --- | --- | --- |
| 1. Strategic clarity and coherence (25) | **Strong, 19** | Exemplary, 25 | "Customer truth desk" is a clear, distinctive point of view, and slide 2 says what Luma should *not* do. Two things hold it back. The trust map's headline claim ("every pilot miss fell outside the box") is easy to break with the brief's own evidence. Also, the 85% license bar on slide 8 is never tied back to the 75% pilot result, so the AI and calibration answers don't fully connect. |
| 2. Depth of thinking about AI (30) | **Strong, 23** | Exemplary, 30 | Very good use of the pilot (9 of 12, Gen Z, deeper tones, untraceable themes, shallow AI interviews). "Stale by construction" and "pulled to the average" are non-obvious and sourced. Docked because the headline risk number compares revenue with a cost saving, and because the deck does not say outright that the pilot tools would *fail* its own license test. |
| 3. Realism and feasibility (25) | **Strong, 19** | Exemplary, 25 | Strong on sourcing, the renewal levers, no layoffs and the budget math. But Luma Circle collects skin-tone data (special-category data under GDPR when it reveals ethnic origin) in days 1–30, before any privacy assessment. The brief says legal has not approved *any* tool for customer-level data. Q1 savings also depend on an assumption that is not on the slides (cutting volume before renewal). |
| 4. Communication and creativity (10) | **Strong, 8** | Exemplary, 10 | Clean design, action titles, original ideas (Circle, Ledger, trust map). Slide 6 is dense. Slide 4's renewal labels sit under the wrong quarters. One risk line reads as "cut before validation", the opposite of our own rule. |
| 5. Q&A performance (10) | n/a | Prep in `docs/qa-prep.md` | Not scored on paper. |
| **Total (excluding Q&A)** | **69 / 90** | | |

## The 10 weakest points, worst first

1. **Revenue compared with cost (slide 5).** "$24M miss = 3.8x the annual saving" sets lost *sales* against a *cost* saving. Any CFO will catch it. *Fix:* use gross profit. At a ~70% margin the miss is ~$17M of gross profit, 2.6x the $6.4M saving. Breakeven is a ~$15M forecast. The footnote's "even at $15M, the $9M miss beats the saving" is also wrong on a margin basis (it is ~$6.3M, breakeven), so it is reworded.
2. **Luma Circle breaks the legal constraint in the first 30 days (slides 6, 9).** Inviting 2,000 customers with skin-tone and age quotas in days 1–30 means collecting special-category data before any privacy impact assessment. The deck itself only starts that assessment in days 61–90. *Fix:* days 1–30 design the consent flow and run the panel's privacy review. The first 2,000 are invited in days 61–90, US first, EU after the review. Panel cost starts in Q2, not Q1.
3. **The pilot's 75% fails our own 85% bar, and the deck never says so (slide 8).** The "AI answers" box shows "Pilot: 9 of 12 concepts matched" as if that earns AI the box. *Fix:* say it plainly. 9 of 12 is 75%, below the 85% license bar, so off-the-shelf AI only narrows the shortlist until it earns a license on Luma data. This also strengthens "calibrate before you cut".
4. **"Every pilot miss fell outside that box" overclaims (slide 8).** The untraceable review themes were a miss on an AI-answers task (review themes). *Fix:* the AI-answers box now says themes count only when every one links to a real comment, and untraceable themes are refused. The headline stays true because that miss fails the box's own entry rule.
5. **New lines are understated (slides 3, 5).** "AI is not free: $1.4M a year of new lines" leaves out Luma Circle ($0.4M), which the table on the same slide shows as new. *Fix:* "$1.8M a year of new lines, including Luma Circle". The model's savings bridge now switches Circle on explicitly, funded by bought boost samples and incentives.
6. **Q1 savings rest on a hidden assumption (slide 4).** The run-rate drops $2.0M in Q1, before any renewal. That only works if contracts fix rates, not volumes. *Fix:* the assumption is on the slide, with the downside (if there are volume minimums, Q1 savings slip a quarter and year-one cash rises ~$0.65M). The chart now shows which levers land each quarter.
7. **Renewal labels sit under the wrong bars (slide 4).** With renewals at months 3, 6 and 10, new terms take effect in Q2, Q3 and Q4. The chart put Renewal 1 under Q1 and Renewal 2 under Q2. *Fix:* the labels move and say "terms".
8. **Agency cut of 68% looks like it comes from the 30% AI discount (slide 3).** A judge will ask how a 30% price cut gives a 68% fall. *Fix:* say that most of it is volume. 50 qual projects become 18 human-led plus AI-moderated waves, the tracker becomes continuous and smaller, and the 30% discount applies only to the AI-moderated work.
9. **The trend engine's budget is vague (slide 7).** "Fund a build with a partner inside the trend-signal and partner lines" is $0.5M a year at most, and the deck doesn't say so. *Fix:* the cap is stated. Anything bigger needs its own business case, approved at the month-9 gate.
10. **A risk line contradicts the rule, and one metric baseline is a single data point (slide 11).** "Cut agency volume before validation" reads as cutting before you calibrate. The "−60%" forecast error is one launch, not a baseline. *Fix:* "If savings lag, cut agency volume first, never the real-customer checks". The baseline is labeled "Glow Drops", and a Luma Circle representativeness metric is added so the panel has a measurable target.

## Contradictions with the brief's constraints

| Constraint | Before | After |
| --- | --- | --- |
| Budget: $9.6M, everything inside the envelope | Holds ($9.6M exit run-rate, one-time $1.5M funded from year-one savings). New-line total understated | Holds. New lines stated in full ($1.8M) |
| Legal: no AI tool approved for customer-level data, review limits the first 90 days | **Broken by Luma Circle in days 1–30** | Circle consent and privacy review first, invites in days 61–90, US first |
| Data: scattered, repository needed before AI is grounded | Holds (repository in months 3–9, gate before any build) | Unchanged |
| Skills: no data scientists, limited hiring | Holds (train 24, borrow 1 analyst, partner retainer, 2 re-skilled) | Unchanged |
| Agencies: 3 renew within 12 months | Holds. Q1 savings depend on an unstated volume assumption | Assumption stated on slide 4 with its downside |
| No layoffs | Holds (same 24 people, new roles add to 24) | Unchanged |
| Limited hiring | Holds (no external hires assumed) | Unchanged |
| Anonymity | Deck and .pptx clean. The exported PDF's Producer field carried a non-English macOS version string, a weak fingerprint | PDF metadata scrubbed to "Team 41" in `deck/render.sh` |

## What not to change

The point of view, the three distinctive ideas (Luma Circle, Forecast Ledger, trust map), the 10-slide structure, the sourcing table and the renewal terms are the strongest parts of the deck. All fixes above are inside those, not around them.
