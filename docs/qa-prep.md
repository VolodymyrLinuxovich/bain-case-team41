# Q&A prep: live final, Dec 3 (5 minutes of judge questions), lean deck

Every number below matches the deck on `main` and `model/budget.py`. Questions 26 to 35 cover the four gaps closed in round 3: the rival, non-customers in Luma Circle, CFO plan B, and owners and license rights. Slide numbers follow the README for the problem and solution deck (content slides 1 to 10): 4 and 5 are too late, 6 and 7 are AI blind spots, 8 and 9 are money and data, 10 is the plan. The number printed in the slide corner is one higher.

The lean slides carry about half the text. When an answer uses detail that is no longer on a slide, it says where that detail lives: **Detail:** the script, `research/sources.md` or `model/budget.py`. Know those numbers cold, because judges can't see them.

## Who takes what

| Kind of question | First answer | Backup |
| --- | --- | --- |
| Money: the 40%, the budget lines, timing of savings, plan B, panel cost, gross margin, agencies, build vs buy | **Vova** | Mert |
| AI trust: synthetic data, AI blind spots, the rival, Luma Circle, Forecast Ledger, licenses, legal and GDPR, the team, metrics | **Mert** | Vova |

Rules for the room:

- The owner answers in 2 or 3 sentences: answer first, then one number, then the slide. The other person adds at most one sentence, and only if it adds something new.
- If we don't know, say so, then say how we'd find out ("we'd measure it in the first 30 days"). Judges score "acknowledges uncertainty".
- Never give a number that isn't in the deck or the model. If pushed for one, give the range and the assumption.
- Five minutes is about 6 to 8 questions. Keep answers under 30 seconds.

## Money (Vova)

**1. The CFO says AI can do most of what agencies do. Why not take the full 40% out as cash this year?**
Because the contracts renew at months 3, 6 and 10, and we calibrate before we cut. The run-rate hits $9.6M at month 12. Year-one cash is $13.0M, 19% below today, including $1.5M of one-time costs. Cutting faster means either breaking contracts or cutting before we know which methods work. One more Glow Drops costs about $16.8M of gross profit, 2.6 years of savings (slide 4, sales bars). **Detail:** the renewal months are on slide 2's footnote and slide 9's table.

**2. Why is the team's pay inside the $16M? What if it isn't?**
It's an assumption, in slide 2's footnote: 24 people at about $170k loaded is $4.1M, the dark base of the waterfall. **Detail:** `research/sources.md` (Salary.com ~$120k base, BLS benefits 29.9%). If pay sits outside the $16M, the target becomes a plain 40% cut of external spend, which is easier than the 54% cut to non-people spend we planned for. We took the harder reading on purpose.

**3. Agencies fall 68%. The agency itself only claimed 30%. How?**
Mostly volume, not price. About 50 qual projects become 18 human-led projects plus AI-moderated waves. The tracker becomes continuous with a smaller sample plus social data ($2.4M to $0.8M). Bought surveys shrink to real-sample tests for final launch and pricing calls only. The 30% discount applies only to the AI-moderated work. Slide 2 shows only "50 qual projects become 18". **Detail:** the line-by-line split is in `model/budget.py` (TARGET and LEVERS_BY_QUARTER) and is said out loud in the script (slide 2).

**4. You save $2.0M of run-rate in Q1, before any renewal. Is that real?**
It rests on one stated assumption, in slide 3's footnote: the contracts fix rates, not volumes. So Luma can simply commission less. We pause about 11 studies with no named decision owner, move open-end and review coding in house, and drop overlapping data feeds. **Detail:** the Q1 levers are in `model/budget.py` (LEVERS_BY_QUARTER) and in the script (slide 3). They are not on a slide. If there are volume minimums, those savings wait one quarter and year-one cash rises about $0.65M. The month-12 run-rate doesn't change.

**5. Where does the $1.5M one-time cost come from?**
From year-one savings. It's already inside the $13.0M year-one cash figure. It pays for pulling agency archives into the repository ($0.6M), legal reviews and contract counsel ($0.3M), parallel AI-vs-human runs on 8 studies ($0.4M) and training ($0.2M). These are the bars on slide 3. The "8 studies" is in `model/budget.py`.

**6. Why not build? The innovation team says proprietary tools can't be copied.**
Today Luma has no engineers, no unified data, and no legal approval for customer-level data, so a build in year one would be an expensive prototype on generic data. What competitors can't copy is Luma's own data: the repository and Luma Circle. So we test first. The innovation team backtests on Glow Drops. If the tool flags the shift 3+ months before launch, we build with a partner from month 9, capped at the $0.5M already in the signal and partner lines. Anything bigger needs its own business case (slide 5, last row). **Detail:** that the $0.5M is the existing signal and partner lines is in `model/budget.py`.

**7. Leaders want AI answers directly. Why only ~30 seats for researchers instead of self-serve for everyone?**
Unchecked self-serve is how the next Glow Drops and the next data leak happen. Leaders get speed through an insight lead in every launch and pricing decision, with 48-hour answers for routine questions. Everyone else gets an approved sandbox for non-customer data by day 30, which is faster than the free chatbots they use now (slides 9 and 10).

**8. You budget $1.8M a year of new lines. What if vendors cost more?**
Each line is small and stated: platform $0.4M, Luma Circle $0.4M, review analytics $0.2M, signals $0.25M, repository $0.15M, data-science partner $0.25M, privacy and training $0.15M. If one overruns, the quarterly CFO checkpoint takes it out of agency volume first, never out of the real-customer checks (slide 10, "Savings short"). **Detail:** slide 2 shows only the +$1.8M total. The line items are in `model/budget.py`.

**9. Why keep two agencies instead of one?**
They do different jobs: one AI-forward agency for scaled AI-moderated waves and the tracker, and one craft agency for deep human qual and recruiting Gen Z and deeper-tone customers. One agency would recreate the dependence and data lock-in we're trying to end. The bake-off decides which two (slide 9). **Detail:** the AI-forward vs craft split is no longer on a slide. Say it out loud.

**10. What if an agency refuses the new terms?**
That's the leverage of having three contracts up this year: we keep two of three, and refusing the terms is how an agency becomes the third. Data return within 30 days is not negotiable, because the archive is the asset. If the craft agency we need refuses, we'd run one more year on current terms for deep qual only and re-tender, and say honestly that it slows the savings on that line.

**11. Where does the 70% gross margin come from?**
It's an assumption, in slide 4's footnote. Estée Lauder reported 74.0% for fiscal 2025, and we rounded down to be conservative (`research/sources.md`). At 60%, the miss is still about $14M of gross profit, 2.3 times the saving.

**12. The $40M Glow Drops forecast is made up.**
Yes, it's a stated assumption: about 2% of revenue for a new serum line at a $1.8B brand. The useful number is the breakeven. Above a ~$15M forecast, the gross profit lost to one more miss is bigger than a full year of savings. The $40M is in slide 4's footnote. **Detail:** the ~$15M breakeven is in `model/budget.py`.

## AI trust (Mert)

**13. Why trust synthetic respondents at all?**
Only where they earn it. A method needs 85% agreement with real customers inside every priority segment, over 3+ parallel runs, with every output traced to real data, and a retest every 6 months (slide 7, second row). **Detail:** "3+ parallel runs" and the 6-month retest are not on the slide. The pilot got 75% with off-the-shelf tools and no Luma data, so it fails our bar. Today AI shortlists and real samples decide. Bain saw about 90% once synthetic customers were grounded in internal data, which is why the repository comes before the cuts.

**14. Why 85%? Isn't that arbitrary?**
It's a starting bar, and we say so. It has to sit clearly above the pilot's 75%, and the Forecast Ledger will show whether it's right. The bar also moves with the stakes: screening can live with a lower bar, while final launch, shade and pricing calls always use real customers.

**15. The brief reports the segment misses separately from the 9 of 12. Are you saying the 3 wrong concepts were the Gen Z ones?**
No, and slide 6's footnote says so. The 9 of 12 is the overall ranking. The Gen Z, skin tone and premium failures are separate findings. Our point is narrower: AI was weakest exactly in the segments Luma needs to grow, so it can't decide there until it earns a license. The untraceable review themes are the same lesson: every theme must link to a real comment, or it isn't used (slide 5, second row).

**16. How does Luma Circle avoid hearing only from fans?**
Three ways. We recruit beyond loyalty members, through social commerce and Gen Z creators. Quotas cover all 10 Monk skin tones and age bands, and we measure whether every cell is filled (slide 7, first row). And the Circle is never the only source for go/no-go: final launch and pricing tests still use real outside samples, and the Ledger compares the Circle's answers with them, so a fan bias would show up as a calibration gap.

**17. Is $0.4M enough for a 10,000-person panel?**
Yes, but only just, and we say so. It's about $0.1M of software, about $0.1M of rewards for 6,000 customers (half paid in product at cost), and about $0.18M for 4,000 non-customers: $40 a year in cash each, plus recruiting. That comes to about $0.38M. It breaks even at about $45 a year per non-customer, and the first 2,000 members tell us the real number. The 3-person signals desk runs it, with no new hires. **Detail:** `research/sources.md` (Luma Circle stress test) and `circle_cost()` in `model/budget.py`.

**18. Isn't skin tone sensitive data under GDPR?**
It can be: skin tone can reveal ethnic origin, which makes it special-category data under Article 9. That's why the first 30 days are consent design and a privacy review with legal, and the first 2,000 invites only go out in days 61 to 90, US first, EU after the review (slides 7 and 10). **Detail:** slide 7's footnote says skin tone is sensitive data. The Article 9 reasoning is in `research/sources.md`. Explicit opt-in is cleaner than anything an agency or a vendor can offer us.

**19. What if legal takes 6 months, not 90 days?**
The first 90 days are designed to run on public and anonymized data: reviews, social and retail signals, non-customer tests. Q1 savings don't need legal at all. What slips is Luma Circle and anything using customer-level data. The budget barely moves: until the Circle launches, we keep buying boost samples from the agency and don't spend the panel's $0.4M. What we lose is speed on the customers AI gets wrong. We don't loosen the gate: zero customer data in unapproved tools, whatever the delay.

**20. Who keeps the Forecast Ledger honest? Isn't the insights team grading its own homework?**
Predictions are logged before launch and time-stamped, so nobody can edit them after the result. The 3-person methods team runs the Ledger, and it scores the insights team's own calls the same way it scores AI and agencies. The Head of Insights reports it to the CFO every quarter, next to the run-rate (the Ledger row on slide 7, reporting in slide 10's footnote). A method that keeps missing loses its license, including a human one.

**21. Luma only has a few launches a year. How does the Ledger get enough data?**
It doesn't wait for launches. It scores every concept and pricing test against the real-sample result, every parallel run, and tracker predictions against sales. That's dozens of comparisons a year. Launches are just the slowest, most important signal.

**22. The AI interviewer missed emotion and identity. Does AI have any role in qual?**
Yes, for breadth, not depth. AI-moderated waves cover scale at 30% lower cost. Identity, confidence and self-expression go to 18 human-led projects. There AI only transcribes (slide 7, third row). The 18 projects are on slide 2, and the 30% is in slide 9's contract terms.

**23. Can strong qual researchers really become insight leads and methods people, with no hires?**
The same 24 people get new jobs: 8 insight leads, 6 qual craft, 3 signals desk, 3 methods, 2 repository, 2 leadership. Slide 9 shows only the 8 insight leads. **Detail:** the full split is not on a slide, so say it. The insight lead role is the researchers' existing judgment moved earlier in the decision. The technical gap is filled by training all 24, re-skilling two people, a borrowed analyst and a data-science partner on retainer.

**24. How do you stop managers pasting customer data into free chatbots?**
A clear policy and an approved sandbox by day 30, plus data-loss monitoring. Mostly, we make the approved path faster than the shadow one: 48-hour answers through the insight lead. The metric is zero customer data in unapproved tools (slide 9).

**25. "Decisions influenced" sounds soft. How do you actually measure it?**
Insight leads log every launch and pricing decision at its gate: did insight reach the decision before the call, yes or no. We measure the real baseline in the first 30 days (our ~30% is an assumption) and set targets relative to it: 80% at month 12 and 95% at month 18. Only "30% → 95%" is on slide 9. **Detail:** the month-12 target of 80% is in this answer only, so say it. We pair it with hard numbers: forecast error on the Ledger and the run-rate.

## Round 3: the new gaps

**26. A rival halved its development cycle with always-on AI. Luma has no engineers. How do you keep up? (Mert)**
We don't need engineers to stop research being the slow step. We buy the AI platform, review analytics and trend feeds, so vendors do the engineering. Then three things cut the time: AI screening in the zone where it's licensed, Luma Circle answering in 48 hours, and an insight lead inside the decision instead of a report after it. Research time per launch goes from 8 weeks to 2 by month 18 (slide 5). We'd be honest that research is only part of the cycle. Our job is to make sure it's never the part that holds a launch back.

**27. Isn't 8 weeks to 2 just the research piece? The rival cut the whole cycle. (Mert)**
Yes, and we say so. We can promise the part insights owns. The brief says studies take 6 to 10 weeks and findings arrive after the decision, so research is today's bottleneck. We also don't take the rival's ad at face value. "Always-on, AI-powered" is a claim, and we'd benchmark against their actual launch cadence, not their marketing.

**28. How do you recruit non-customers who don't like Luma? What do you pay them? (Mert)**
They don't need to like Luma. They need to buy beauty, and they're the shoppers buying indie today. We find them through creators and the social commerce channel, screen out current buyers, and pay cash: about $40 a year for 6 to 8 short surveys, because a Luma product reward means nothing to them. They're 40% of the panel and filled against the same skin-tone and age quotas. **Detail:** `research/sources.md`, Luma Circle stress test.

**29. With 40% non-customers paid in cash, does Luma Circle still fit $0.4M? (Vova)**
Yes, with little room: about $0.38M in steady state. It breaks even at about $45 a year per non-customer. If the first 2,000 members show we need more, we pay customers fully in product at cost first, which saves about $0.05M. Then we take up to $0.05M from fieldwork incentives. We never fund it from the real-sample tests. **Detail:** `circle_cost()` in `model/budget.py`.

**30. The CFO says no to run-rate. She wants 40% in year-one cash. What exactly do you cut first? (Vova)**
The gap is $3.4M: $13.0M of year-one cash against $9.6M. In order, we'd freeze new qual, which saves about $1.3M over two quarters, then skip the parallel runs ($0.4M), then skip the repository (about $0.7M). That's about $2.4M. The last $1M means freezing new qual for the whole year and skipping training too. That's a year with no deep qual on any launch, no validation and no memory. It's the too-deep path on slide 3, and we'd show her that trade before she makes it. **Detail:** `plan_b()` in `model/budget.py`.

**31. Who can veto an AI license, and what happens when marketing disagrees? (Mert)**
The Head of Insights and Legal approve licenses, and either can refuse (slide 10 footnote). Legal's no on privacy is final. If marketing disagrees on a method, it can run it as an exploratory read with its prediction logged on the Ledger, but not as the basis for a launch or pricing call. If the method beats the licensed one on the Ledger, it earns the license. Disputes go to the CFO and CMO, who sponsor the plan, at the quarterly review.

**32. A launch fails because of pricing or distribution, not research. Does the Forecast Ledger blame research? (Mert)**
No. The Ledger scores what research predicts: purchase intent, and early trial among real customers. Sales are only a check. If trial among real customers matched the prediction and the launch still missed on price or shelf placement, research was right and the miss is logged against execution. The methods team writes the reason down where everyone can see it.

**33. Marketers still want fast AI answers. Won't they go back to free chatbots? (Mert)**
Only if the approved path is slower, so we make it faster. There's an approved sandbox by day 30, routine screening in 48 hours through their insight lead, and answers grounded in Luma's own data instead of generic ones. Data-loss monitoring backs that up, and the metric is zero customer data in unapproved tools (slide 9).

**34. The qual team hears "AI does the volume". Why would they buy in? (Mert)**
Because the volume is the part they don't want: transcription, coding and first-pass summaries, the four-week jobs. What stays human is what the brief says they value most: emotion, identity, shade, Gen Z. Their judgment also gets more power. They sit in the decisions as insight leads, and the Head of Insights decides which AI is licensed. And the pilot proved them right: the AI personas were generic. There are no layoffs. The same 24 people get new jobs (slide 9).

**35. Isn't an owned panel just what every beauty brand already has? (Mert)**
The panel isn't new. How we use it is. Most brand panels are loyal customers, so they hear fans. Ours is 40% non-customers, with measured quotas across 10 skin tones and age bands. Its answers are scored on the Forecast Ledger against outside real samples. And it later grounds synthetic customers in exactly the segments where AI failed the pilot. It's the data that makes AI usable for Luma's growth customers.
