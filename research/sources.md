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

## Our assumptions and their basis (all in model/budget.py, stated on slides 3, 5 and 11)

| Assumption | Basis | If it is wrong |
| --- | --- | --- |
| The $16M includes the 24 people at ~$170k loaded each ($4.1M) | ~$120k average base for a consumer insights manager ([Salary.com 2025](https://salary.com/research/salary/alternate/consumer-insights-manager-salary); posted beauty ranges $95k to $125k). Benefits are 29.9% of private-industry pay ([BLS ECEC Dec 2025](https://www.bls.gov/news.release/ecec.htm)), so 120 / 0.70 ≈ 171 | If pay sits outside the $16M, the cut is a plain 40% of external spend and gets easier. If pay is higher, the cut to everything else gets deeper |
| Agency spend $9.4M: ~50 qual projects at ~$90k, $2.4M tracker, $2.5M surveys and tests | Brief: spend is mostly 3 agencies, a tracker, quarterly surveys, ~50 qual projects. Vendor guides put focus groups at $7k to $20k per group and small studies at $20k to $80k ([Drive Research](https://www.driveresearch.com/market-research-company-blog/how-much-does-market-research-cost/), [AQR](https://www.aqr.org.uk/faq/projects)). Luma's are multi-market (US and EU) with video, so ~$90k | The split between agency lines moves, the $9.4M total barely does |
| Renewals at months 3, 6 and 10 | Brief: all three renew within 12 months. Spreading them evenly is the neutral choice | If they bunch late, year-one cash savings shrink. The month-12 run-rate holds because new terms start at renewal |
| Glow Drops first-year forecast $40M (~2% of revenue), so the 60% miss is $24M | Size of a new serum line at a $1.8B brand | Even at a $15M forecast the miss ($9M) beats the $6.4M yearly saving |
| ~30% of launch and pricing decisions get insight input before the call today | No data in the brief. Implied by "findings arrive after the decision is made" | We measure the real baseline in the first 30 days and keep targets relative to it |
| Luma Circle panel costs $0.4M a year at 10,000 members | ~$0.1M panel software plus ~$25 per member per year in incentives, paid partly in Luma product at cost. Run by the signals desk, no new hires | Funded by cutting bought real-customer samples from $0.7M to $0.4M and other fieldwork incentives from $0.2M to $0.1M, so the $9.6M total is unchanged |
