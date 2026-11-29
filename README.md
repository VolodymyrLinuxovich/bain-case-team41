# Team 41: Luma Beauty case

BCEC x HBSA Bain & Company Case Competition, Fall 2026.

- Brief: `case/luma-case-brief.pdf`
- Deck source: `deck/build.cjs` (pptxgenjs), output in `out/`
- Budget model: `model/budget.py` (every dollar figure in the deck)
- Sources: `research/sources.md`
- Teammate prompts: `prompts/`

## Dates

| What | When |
| --- | --- |
| Submission (one person, anonymous deck) | Sun Nov 29, 11:59pm PT |
| Finalists announced (top 5) | Dec 1 |
| Live final, Chou N100 Haas | Dec 3, 6 to 8pm: 10 min talk + 5 min Q&A |

## Rules that bite

- Max 10 content slides (title, AI disclosure and references slides don't count).
- Answer Q1 (CFO, full cost) and Q2 (90 days, 18 months, metrics, risks), plus one more. We chose sourcing.
- No identifying info in the deck. Only "Team 41" on the title slide and in the filename.
- AI disclosure slide required.

## Build

```
cd deck && npm install && cd ..
python3 model/budget.py
node deck/build.cjs "$PWD/out/Team 41 - Luma.pptx"
./deck/render.sh   # Keynote must be open; writes the PDF and out/png/
```
