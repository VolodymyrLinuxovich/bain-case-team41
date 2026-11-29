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

# Quarterly run-rate (ex one-time) as savings land. Renewals assumed at months 3, 6 and 10.
RUN_RATE_BY_QUARTER = [3.5, 3.0, 2.6, 2.4]
ONE_TIME_BY_QUARTER = [0.5, 0.5, 0.4, 0.1]

GLOW_DROPS_FORECAST = 40.0  # assumed year-one revenue forecast, $M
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
    new_lines = 0.4 + 0.2 + 0.25 + 0.15 + 0.25 + 0.15
    print(f"new recurring AI, data, skills, governance lines {new_lines:.2f}")
    cash = sum(RUN_RATE_BY_QUARTER) + one
    print(f"one-time {one:.1f}  year-1 cash {cash:.1f}  cut {1 - cash / base:.0%}")
    for q, (r, o) in enumerate(zip(RUN_RATE_BY_QUARTER, ONE_TIME_BY_QUARTER), 1):
        print(f"  Q{q}: run-rate {r * 4:.1f}/yr, cash {r + o:.1f}")
    miss = GLOW_DROPS_FORECAST * 0.6
    print(f"Glow Drops miss {miss:.0f} vs annual saving {base - tgt:.1f}: {miss / (base - tgt):.1f}x")
    print(f"GDPR ceiling {REVENUE * GDPR_MAX_SHARE:.0f}")


if __name__ == "__main__":
    main()
