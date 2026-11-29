# Outside research

| Claim used | Source | Note |
| --- | --- | --- |
| Synthetic customers grounded in internal data replicated ~90% of key outcomes in a backtest; start by augmenting research, not replacing it | [Bain, Synthetic Customers Earn Their Stripes](https://www.bain.com/insights/synthetic-customers-earn-their-stripes/) | Judges are from Bain. Contrast with the pilot's 9 of 12 (75%) using off-the-shelf tools with no Luma data |
| LLM purchase-intent answers can match human distributions on personal care concepts (57 surveys) | [Maier et al. 2025, arXiv:2510.08338](https://arxiv.org/abs/2510.08338) | One category only, depends on the elicitation method |
| Silicon samples flatten minority opinions and fail across demographic subgroups | [Li, Li, Qiu 2025, arXiv:2507.02919](https://arxiv.org/abs/2507.02919); [Kim et al., arXiv:2512.23889](https://arxiv.org/abs/2512.23889) | Supports "not licensed for Gen Z and deeper skin tones" |
| Monk Skin Tone scale, 10 shades, more representative than Fitzpatrick | [Google](https://blog.google/technology/research/ai-monk-scale-skin-tone-story/) | Quotas in real samples |
| GDPR fines up to 4% of global turnover; biometric data is special category when used to identify people | GDPR Art. 9, Art. 83(5); [IAPP](https://iapp.org/news/a/biometrics-in-the-eu-navigating-the-gdpr-ai-act) | $1.8B x 4% = $72M ceiling |
| 57% of enterprise employees entered confidential info into public AI tools | TELUS Digital 2025, via [TechRepublic](https://www.techrepublic.com/article/news-employees-share-company-secrets-on-chatgpt/) | The "77%" LayerX figure is a share of AI users only. Don't cite it as all employees |
| Research teams with only basic AI features are 4x more likely to lose influence | [Qualtrics 2026 Market Research Trends](https://www.qualtrics.com/news/research-teams-not-using-ai-are-four-times-more-likely-lose-organizational-influence/) | Vendor survey |
| 98% of US market researchers used gen AI, 4 in 10 report errors | [Harris Poll and QuestDIY via VentureBeat](https://venturebeat.com/ai/98-of-market-researchers-use-ai-daily-but-4-in-10-say-it-makes-errors) | Vendor survey |
| Gen Z discovers beauty products on social media (TikTok first) | [Tinuiti 2025 Beauty Marketing Study](https://tinuiti.com/research-insights/research/2025-beauty-marketing-study/) | Figures vary by survey wording |
| Fenty 40-shade launch: deeper shades sold out, sales $72M to $100M in the first month or so | [Time](https://time.com/collection-post/5412503/fenty-beauty) | Sources disagree. Not used on slides |

## Our assumptions and their basis (all in model/budget.py, stated on slides 3, 4, 5 and 11)

| Assumption | Basis | If it is wrong |
| --- | --- | --- |
| The $16M includes the 24 people at ~$170k loaded each ($4.1M) | ~$120k average base for a consumer insights manager ([Salary.com 2025](https://salary.com/research/salary/alternate/consumer-insights-manager-salary); posted beauty ranges $95k to $125k). Benefits are 29.9% of private-industry pay ([BLS ECEC Dec 2025](https://www.bls.gov/news.release/ecec.htm)), so 120 / 0.70 ≈ 171 | If pay sits outside the $16M, the cut is a plain 40% of external spend and gets easier. If pay is higher, the cut to everything else gets deeper |
| Agency spend $9.4M: ~50 qual projects at ~$90k, $2.4M tracker, $2.5M surveys and tests | Brief: spend is mostly 3 agencies, a tracker, quarterly surveys, ~50 qual projects. Vendor guides put focus groups at $7k to $20k per group and small studies at $20k to $80k ([Drive Research](https://www.driveresearch.com/market-research-company-blog/how-much-does-market-research-cost/), [AQR](https://www.aqr.org.uk/faq/projects)). Luma's are multi-market (US and EU) with video, so ~$90k | The split between agency lines moves, the $9.4M total barely does |
| Renewals at months 3, 6 and 10 | Brief: all three renew within 12 months. Spreading them evenly is the neutral choice | If they bunch late, year-one cash savings shrink. The month-12 run-rate holds because new terms start at renewal |
| Glow Drops first-year forecast $40M (~2% of revenue), so the 60% miss is $24M of sales | Size of a new serum line at a $1.8B brand | Breakeven is a ~$15M forecast: above that, the lost gross profit beats the $6.4M yearly saving |
| Gross margin ~70%, so the $24M miss is ~$17M of gross profit (2.6x the saving) | [Estée Lauder FY2025 results](https://www.elcompanies.com/en/news-and-media/newsroom/press-releases/2025/08-20-2025-110025649): gross margin 74.0% (71.7% in FY2024). We round down to be conservative | At 60% margin the loss is still $14M, 2.3x the saving |
| Agency contracts fix rates, not volumes, so Luma can commission fewer projects before renewal (Q1 savings: −$2.6M run-rate) | Common for research master service agreements, where projects are scoped one by one. The brief says nothing on minimums | If there are volume minimums, Q1 savings slip to Q2 and year-one cash rises by ~$0.65M. The month-12 run-rate is unchanged |
| ~30% of launch and pricing decisions get insight input before the call today | No data in the brief. Implied by "findings arrive after the decision is made" | We measure the real baseline in the first 30 days and keep targets relative to it |
| Luma Circle panel costs $0.4M a year at 10,000 members | ~$0.1M panel software plus ~$25 per member per year in incentives, paid partly in Luma product at cost. Run by the signals desk, no new hires | Funded by cutting bought real-customer samples from $0.7M to $0.4M and other fieldwork incentives from $0.2M to $0.1M, so the $9.6M total is unchanged. Starts in Q2: invites go out in days 61 to 90, after legal reviews consent and the panel tool, since skin tone can reveal ethnic origin (GDPR Art. 9). US first, EU after the review |
| 40% of Luma Circle members are non-customers | The brief's growth problem is younger shoppers who discover brands through creators and buy indie. A loyalty-only panel would only hear fans | Non-customers are recruited through creators and the social commerce channel, and paid in cash. Stress test below: it fits the $0.4M, with little room |
| Plan B gap is $3.4M | Year-one cash $13.0M minus the $9.6M target | **The levers on slide 3 close only ~$2.4M** (`plan_b()` in the model): freezing new qual for two quarters saves at most $1.32M (no qual spend at all in Q1 and Q2), skipping the parallel runs $0.4M, skipping the repository $0.67M ($0.6M one-time plus half a year of the $0.15M line). Closing the full $3.4M takes a full-year freeze on new qual plus skipping the parallel runs, the repository and training ($3.5M) |

## Luma Circle cost with 40% non-customers (round 3 stress test, `circle_cost()` in model/budget.py)

Customers will take part of their reward in Luma product. Non-customers mostly won't, so they get cash, and they cost money to recruit.

| Line | Assumption | $M a year |
| --- | --- | --- |
| Panel software | Same as before | 0.100 |
| 6,000 customers | $25 a year of rewards, half in product at cost (30% of value at a ~70% margin), half cash: $16.25 each | 0.098 |
| 4,000 non-customers, rewards | $40 a year cash: 6 to 8 short surveys at $5 to $7. Typical consumer incentives are $1 to $5 for a survey under 5 minutes and $5 to $10 for 5 to 15 minutes ([QuestionPro](https://www.questionpro.com/blog/survey-incentives-best-practices/)) | 0.160 |
| 4,000 non-customers, recruiting | $15 per recruit through creators and social commerce, 40% replaced each year (1,600 a year) | 0.024 |
| **Total, steady state** | | **0.381** |

- **It fits the $0.4M, with only ~$19k of headroom.** The breakeven is ~$45 a year of cash per non-customer. At $50 it costs $0.42M. At a 60% gross margin (product costs more) it costs $0.39M.
- **Year one is easier than steady state.** The panel starts in Q2 and reaches 10,000 by month 9. The initial recruiting of 4,000 non-customers (~$60k at $15 each) lands inside a partial year of spend.
- **These are assumptions, not quotes.** We found sourced per-survey incentive ranges, but no source for yearly cost per panel member. The first 2,000 members (days 61 to 90) give the real reward and response rates.
- **No change to the model's $0.4M line.** If the first 2,000 show non-customers need more than ~$45 a year, the smallest fix that keeps $9.6M is to pay customers fully in product at cost (saves ~$0.05M, since $25 of product costs Luma ~$7.50), then move up to $0.05M from "Fieldwork incentives, travel, other" ($0.1M). We do not fund it from the real-sample tests.
