# Civics for the People

Who represents you, what they voted for, what it costs, and what happens after a decision is made. San Antonio first, with Austin's council votes alongside.

Live site: https://civics-for-the-people-xfny.vercel.app

## Pages

| Address | What it does |
|---|---|
| `/` | Starting points, by question |
| `/districts`, `/districts/7` | Find a district, and see how its seat voted |
| `/members/kaur` | One person's record: taking part, votes by subject, who voted the same way |
| `/decisions`, `/decisions/<id>` | What a vote did, what it did not do, who voted for it and why, what happened next |
| `/votes` | The explorer: district map, one member's line, the ring, the arena story, the roll call |
| `/arena` | The arena case file: stages, money, decisions, studies, promises, changes, open questions, sources |
| `/quiz` | Five real votes with both sides |
| `/method` | How votes are chosen and checked, what words mean, corrections |

Older links such as `/#sa-2026-08-17-ballot` and `/#member-galvan` still work.

## Data

Votes are in `src/data/council.json`. The arena case file is in `src/lib/arena.ts`. District shapes are in `src/lib/districts.ts`.

Each vote has the full roll call, its sources, and these fields:

- `official`: the roll call came from city minutes or a vote sheet. If false, the page says it is provisional.
- `checked`: the date of a second reading against the record, or null.
- `conflict`: what two records disagree about, or null. Never pick a side silently.
- `instrument`: motion, amendment, resolution or ordinance.
- `didNot`, `next`: what the vote did not do, and what followed. Leave null if unknown.
- `temporary`: a vote cast by someone who held a seat that day but is not on today's council.

Run `npm run check` after any change. The build stops if a roll call does not match its tally or has no source.

Rules: never invent a figure, never count an absence or abstention as a no, never add proposed and paid money together, and say "not on file" when something is missing. Log fixes in `src/pages/method.tsx`.

## Run it

```bash
npm install
npm run dev
```

Pushing `main` deploys to Vercel. Pushing any other branch makes a separate preview, linked in the Vercel dashboard.

## License

MIT

## Look

Loud, like a basketball magazine. `Scoreboard.tsx` sums up each decision, `Paddles.tsx` shows the vote, `Card.tsx` is a trading card for each member with their district's outline, and `Tab.tsx` is the cover art. Every card is the same color so color never hints at a side. Solid black means yes and outlined white means no.

Headlines are in `src/data/headlines.json`. Change one there and it changes everywhere. A vote with no headline uses its plain title.
