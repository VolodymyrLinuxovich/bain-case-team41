"""Luma insights budget model. Every dollar figure in the deck comes from here.

All amounts in $M per year unless noted. Assumptions are ours (the brief gives only the $16M total,
24 people, 3 agencies, ~50 qual projects, an annual tracker and quarterly surveys).
Run: python3 model/budget.py
"""

# Basis for each assumption: research/sources.md. Loaded cost = ~$120k base / 0.70 (benefits ~30% of pay, BLS).
BASELINE = {
    "Insights team, 24 people (~$170k loaded each)": 4.1,
    "Agency qual, ~50 projects (~$90k each)": 4.5,
    "Agency annual brand tracker": 2.4,
    "Agency quarterly surveys + concept/pricing tests": 2.5,
    "Syndicated sales, panel and social data": 1.6,
    "Fieldwork incentives, travel, other": 0.9,
}

# Steady state from month 12 (exit run-rate). Same 24 people, no layoffs.
TARGET = {
    "Insights team, 24 people (2 seats re-skilled)": 4.1,
    "Agency deep qual, ~18 human-led projects": 1.5,
    "Agency AI-moderated qual waves (30% cheaper)": 0.3,
    "Continuous brand tracker, smaller sample + social": 0.8,
    "Agency real-sample quant: final launch and pricing tests": 0.4,
    "Luma Circle: owned, consented customer panel (platform + incentives, partly in product)": 0.4,
    "AI research platform (one, ~30 seats)": 0.4,
    "Review/text analytics with source tracing": 0.2,
    "Social + retail trend signals": 0.25,
    "Research repository (Luma-owned)": 0.15,
    "Syndicated sales + panel data (kept)": 0.6,
    "Data-science partner retainer + borrowed analyst": 0.25,
    "Privacy reviews, training, validation tooling": 0.15,
    "Fieldwork incentives, travel, other": 0.1,
}

ONE_TIME = {
    "Pull agency + researcher archives into the repository, consent check": 0.6,
    "Legal/security reviews, DPIAs, contract counsel for 3 renewals": 0.3,
    "Parallel runs: AI and human on the same 8 studies": 0.4,
    "Training all 24 + change management": 0.2,
}

# Quarterly run-rate (ex one-time) as savings land. Renewals assumed at months 3, 6 and 10,
# so new terms take effect in Q2, Q3 and Q4. Luma Circle starts in Q2: invites go out in days 61-90,
# after legal has reviewed consent and the panel tool (skin tone can be special-category data). Q1 savings need no renewal: we assume the agency
# contracts fix rates, not volumes, so Luma can commission fewer projects before renewal.
RUN_RATE_BY_QUARTER = [3.5, 3.0, 2.6, 2.4]
ONE_TIME_BY_QUARTER = [0.5, 0.5, 0.4, 0.1]

# Savings bridge: what lands each quarter, annualized $M (gross cut, then new lines switched on).
LEVERS_BY_QUARTER = [
    ("Q1, no renewal needed", {
        "Agency qual: pause ~11 studies with no decision owner": 1.0,
        "Agency surveys: open-end and review coding moves in house": 0.6,
        "Syndicated: drop overlapping sales and social feeds": 0.6,
        "Incentives, travel, other": 0.4,
    }, {"Review analytics": 0.2, "Social + retail trend signals": 0.25, "Privacy reviews, training": 0.15}),
    ("Q2, Renewal 1 terms", {
        "Agency qual: 18 human-led projects plus AI-moderated waves": 1.7,
        "Syndicated: renegotiate panel data": 0.4,
        "Incentives, travel, other": 0.3,
        "Agency surveys: bought Gen Z and deeper-tone boost samples move to Luma Circle": 0.3,
        "Incentives: panel incentives move to Luma Circle, partly paid in product": 0.1,
    }, {"AI research platform": 0.4, "Luma Circle panel": 0.4}),
    ("Q3, Renewal 2 terms", {
        "Agency tracker becomes continuous, smaller sample + social": 1.6,
        "Agency surveys and tests: screening moves to licensed AI": 0.4,
    }, {"Research repository": 0.15, "Data-science partner + borrowed analyst": 0.25}),
    ("Q4, Renewal 3 terms", {
        "Agency surveys and tests: real samples for final calls only": 0.8,
    }, {}),
]

# Luma Circle stress test (round 3): 40% of members are non-customers, who need cash, not product.
PANEL = {
    "members": 10_000,
    "noncustomer_share": 0.40,
    "software": 0.10,                 # $M a year, panel platform
    "customer_incentive": 25.0,       # $ value per member per year
    "customer_product_share": 0.5,    # half of it paid in Luma product, at cost
    "noncustomer_cash": 40.0,         # $ cash per member per year: ~6-8 short surveys at $5-7
    "noncustomer_recruit": 15.0,      # $ per recruit through creators and social commerce
    "noncustomer_churn": 0.40,        # share of non-customers replaced each year
}
CIRCLE_BUDGET = 0.4

GLOW_DROPS_FORECAST = 40.0  # assumed year-one revenue forecast, $M
GROSS_MARGIN = 0.70  # assumed; Estee Lauder reported 74.0% for FY2025, so ~70% is conservative
GDPR_MAX_SHARE = 0.04
REVENUE = 1800.0


def main():
    base, tgt, one = sum(BASELINE.values()), sum(TARGET.values()), sum(ONE_TIME.values())
    people = BASELINE["Insights team, 24 people (~$170k loaded each)"]
    assert abs(base - 16.0) < 1e-9, base
    assert abs(tgt - 9.6) < 1e-9, tgt
    assert abs(sum(ONE_TIME_BY_QUARTER) - one) < 1e-9
    assert abs(RUN_RATE_BY_QUARTER[-1] * 4 - tgt) < 1e-9

    non_people = base - people
    print(f"baseline {base:.1f}  target {tgt:.1f}  cut {1 - tgt / base:.0%}")
    print(f"non-people {non_people:.1f} -> {tgt - people:.1f}  cut {1 - (tgt - people) / non_people:.0%}")
    agencies_b = 4.5 + 2.4 + 2.5
    agencies_t = 1.5 + 0.3 + 0.8 + 0.4
    print(f"agencies {agencies_b:.1f} -> {agencies_t:.1f}  cut {1 - agencies_t / agencies_b:.0%}")
    NEW = ["Luma Circle", "AI research platform", "Review/text analytics", "Social + retail trend signals",
           "Research repository", "Data-science partner", "Privacy reviews"]
    new_lines = sum(v for k, v in TARGET.items() if any(k.startswith(n) for n in NEW))
    assert abs(new_lines - 1.8) < 1e-9, new_lines
    print(f"new recurring lines (Luma Circle, AI, data, skills, governance) {new_lines:.2f}")
    cash = sum(RUN_RATE_BY_QUARTER) + one
    print(f"one-time {one:.1f}  year-1 cash {cash:.1f}  cut {1 - cash / base:.0%}")
    for q, (r, o) in enumerate(zip(RUN_RATE_BY_QUARTER, ONE_TIME_BY_QUARTER), 1):
        print(f"  Q{q}: run-rate {r * 4:.1f}/yr, cash {r + o:.1f}")

    # Savings bridge must reproduce the quarterly run-rate and the line-by-line target.
    saved = new = 0.0
    for (label, cuts, adds), rr in zip(LEVERS_BY_QUARTER, RUN_RATE_BY_QUARTER):
        saved += sum(cuts.values())
        new += sum(adds.values())
        assert abs(base - saved + new - rr * 4) < 1e-9, (label, base - saved + new, rr * 4)
        print(f"  {label}: cuts {sum(cuts.values()):.1f}, new lines {sum(adds.values()):.2f}, run-rate {base - saved + new:.1f}")
    assert abs(new - new_lines) < 1e-9 and abs(saved - (base - people - (tgt - people - new_lines))) < 1e-9

    saving = base - tgt
    miss = GLOW_DROPS_FORECAST * 0.6
    lost_gp = miss * GROSS_MARGIN
    # If agency contracts carry volume minimums, Q1 cuts wait for Renewal 1 (new lines still start).
    print(f"  if Q1 cuts slip a quarter, year-one cash rises {sum(LEVERS_BY_QUARTER[0][1].values()) / 4:.2f}")
    print(f"Glow Drops miss {miss:.0f} revenue, {lost_gp:.1f} gross profit vs annual saving {saving:.1f}: {lost_gp / saving:.1f}x")
    print(f"  breakeven forecast {saving / (0.6 * GROSS_MARGIN):.1f}")
    print(f"GDPR ceiling {REVENUE * GDPR_MAX_SHARE:.0f}")

    c = circle_cost()
    assert c <= CIRCLE_BUDGET + 1e-9, c
    non = PANEL["members"] * PANEL["noncustomer_share"]
    headroom_cash = PANEL["noncustomer_cash"] + (CIRCLE_BUDGET - c) * 1e6 / non
    print(f"Luma Circle steady state {c:.3f} of {CIRCLE_BUDGET} (non-customer cash breakeven ${headroom_cash:.0f}/yr)")
    print(f"  at $50 cash {circle_cost(noncustomer_cash=50):.3f}, at 60% margin {circle_cost(margin=0.6):.3f}")

    gap, f2, runs, repo, closed, full = plan_b()
    print(f"Plan B gap {gap:.1f}: freeze qual 2 quarters {f2:.2f} + skip parallel runs {runs:.1f} + skip repository {repo:.2f} = {closed:.2f}, short {gap - closed:.2f}")
    print(f"  freeze qual all year + skip runs, repository and training = {full:.2f}")


def circle_cost(margin=None, noncustomer_cash=None):
    """Steady-state Luma Circle cost, $M a year."""
    P = PANEL
    margin = GROSS_MARGIN if margin is None else margin
    cash = P["noncustomer_cash"] if noncustomer_cash is None else noncustomer_cash
    cust = P["members"] * (1 - P["noncustomer_share"])
    non = P["members"] * P["noncustomer_share"]
    per_cust = P["customer_incentive"] * (P["customer_product_share"] * (1 - margin) + (1 - P["customer_product_share"]))
    return P["software"] + (cust * per_cust + non * cash + non * P["noncustomer_churn"] * P["noncustomer_recruit"]) / 1e6


def plan_b():
    """CFO plan B: what the slide-3 levers close against 40% in year-one cash."""
    base, tgt, one = sum(BASELINE.values()), sum(TARGET.values()), sum(ONE_TIME.values())
    gap = sum(RUN_RATE_BY_QUARTER) + one - tgt
    # Qual run-rate by quarter under the plan ($M/yr): baseline minus the qual levers landed so far.
    qual = 4.5
    qual_rr = []
    for _, cuts, _ in LEVERS_BY_QUARTER:
        qual -= sum(v for k, v in cuts.items() if k.startswith("Agency qual"))
        qual_rr.append(qual)
    freeze_2q = sum(qual_rr[:2]) / 4          # upper bound: no qual spend at all in Q1-Q2
    skip_runs = ONE_TIME["Parallel runs: AI and human on the same 8 studies"]
    skip_repo = ONE_TIME["Pull agency + researcher archives into the repository, consent check"] + TARGET["Research repository (Luma-owned)"] / 2
    closed = freeze_2q + skip_runs + skip_repo
    freeze_year = sum(qual_rr) / 4
    skip_training = ONE_TIME["Training all 24 + change management"]
    return gap, freeze_2q, skip_runs, skip_repo, closed, freeze_year + skip_runs + skip_repo + skip_training


if __name__ == "__main__":
    main()
