# Civics for the People

How city councils in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Corpus Christi, Laredo, McAllen, Brownsville, Midland, Odessa and Lubbock vote, who votes together, and how one decision follows, conflicts with or was chosen over another.

Live site: https://www.civicsforthepeople.org

## Pages

| Address | What it does |
|---|---|
| `/` | Pick your city: a Texas map and a button for each city. New cities go in `CITIES`; ones on the way are listed in `src/lib/texas.ts` |
| `/cities/austin` | One city’s front page. Opening it sets the reader’s city everywhere |
| `/districts`, `/districts/7` | Find a district, and see how its seat voted |
| `/members/kaur` | One person's record: taking part, votes by subject, who voted the same way |
| `/decisions`, `/decisions/<id>` | What a vote did, what it did not do, who voted for it and why, what happened next |
| `/patterns` | How each council votes, related votes, what happened after, and San Antonio and Austin compared |
| `/votes` | Four views, one at a time: the district map, one member, who votes alike, every vote |
| `/quiz` | Five real votes from each city, with both sides |
| `/method` | How votes are chosen and checked, what words mean |
| `/power` | Pick a city, and all mayors at a glance |
| `/power/[city]` | One city's rules, what its mayor can and can't do (`MAYOR`, `RULES`), and council history for San Antonio and Austin (`src/lib/power.ts`) |
| `/power/compare` | Two cities' rules side by side |
| `/together` | Compare any two members: bars, a grid of every pair, and the web. `#castillo` opens a member, `#castillo+galvan` a pair |
| `/elections` | Council seats on the ballot in 2027, who holds them, and the dates. `#dallas` opens a city. Dates and seats are in `src/lib/elections.ts`; the build stops if the seats don’t match `terms.ts` |
| `/ballot` | Council’s vote next to the public vote on the same question. `#dallas` opens a city. Questions, counts and sources are in `src/lib/ballot.ts`; a question tied to a listed council vote takes its count from `council.json`. The precinct section reads `public/precincts/<election>.json`; district totals are in `src/data/by-district.json` and sources in `src/lib/precincts.ts`. The build stops if they don’t add up to the official total. Not in the top menu: it sits under Elections (`under` in `Layout.tsx`) |
| `/more` | The phone menu. Phones (760px and under) get their own view: `src/components/Phone.tsx`, `src/styles/phone.css`, `src/lib/place.tsx` |
| `/report` | How to report an error, by email |

Houston's districts are letters. `districtNumber` counts them (A is 1) and `districtName` turns the number back into what people see.

Older links such as `/#sa-2026-08-17-ballot` and `/#member-galvan` still work.

## Data

Votes are in `src/data/council.json`. Pairs of decisions and what followed are in `src/lib/links-between.ts`. Bios and terms are in `src/lib/terms.ts`; update them after each election. District shapes are in `src/lib/districts.ts`.

Each vote has the full roll call, its sources, and these fields:

- `official`: the roll call came from city minutes or a vote sheet. If false, the page says it is provisional.
- `checked`: the date of a second reading against the record, or null.
- `conflict`: what two records disagree about, or null. Never pick a side silently.
- `instrument`: motion, amendment, resolution or ordinance.
- `didNot`, `next`: what the vote did not do, and what followed. Leave null if unknown.
- A member's vote can be `unrecorded`: the minutes do not say how, or whether, that person voted. McAllen's often do this for whoever ran the meeting.
- `temporary`: a vote cast by someone who held a seat that day but is not on today's council.

Run `npm run check` after any change. The build stops if:

- a roll call does not match its tally, or a vote has no source
- a vote says anything other than yes, no, abstain, absent, recused, on leave, before, unrecorded or no tie
- two votes or two officials share an id
- a vote's id does not match its city and date (`au-2025-01-30-art` has to be Austin, January 30, 2025)
- a statement's `who` is not the id of someone on that vote. Temporary and former members have an `id` of their own.

`npm run check:austin` is optional and needs the internet. It compares Austin votes with the city's own voting list, member by member, and shows any divided vote in the city's list that is missing here. `scripts/austin-items.json` ties our votes to the city's item numbers. Match new ones by reading the city's description, never by the votes alone. The approved minutes are the official record, so read them before changing anything.

`scripts/share-cards.mjs` draws the picture people see when they share a link, one for each vote (`/cards/<vote id>.png`) and one for the site (`/cards/home.png`), before each build. Cards show the count and never name a member. Its fonts are in `scripts/fonts`.

`src/data/read-through.json` holds the date each city's records have been read through, shown on its page. Update it whenever newer minutes are read; the build stops if a vote from city records is newer than its city's date.

`scripts/export-data.mjs` writes the download files, `/data/votes.csv` and `/data/votes.json`, before each build. `SEARCHED` in `src/lib/council.ts` holds how many votes were searched in each city; keep it in step with the methods page. `cityList` is the day an Austin vote was compared with the city's voting list and matched.

Rules: never invent a figure, never count an absence or abstention as a no, never add proposed and paid money together, and say "not on file" when something is missing.

## Run it

```bash
npm install
npm run dev
```

Pushing `main` deploys to Vercel. Pushing any other branch makes a separate preview, linked in the Vercel dashboard.

## Removed

- December 26, 2026: the arena case file and timeline, so the site could focus on voting patterns. The arena votes are still listed.
- December 28, 2026: the front page became "Pick your city." The district map, member cards and newest votes moved to each city's page.
- December 28, 2026: the short magazine headlines (`headlines.json`). Reviewers found them slower to understand than the plain titles, and some read as taking a side. Every vote now leads with its plain title.

### Changed after the December 29, 2026 review

- "What it did" is hidden on vote pages where it said only "Passed." or "Failed." It repeated the result. The description at the top still says what the vote was about.
- The fixed list of San Antonio and Austin votes the mayor lost is replaced by a list for whichever city the reader picks, worked out from the vote records.
- "Most often on the losing side" now ranks by share of votes, not by count, so longer-serving members are not singled out. It needs at least 10 votes.
- "Decided by one vote" in El Paso leaves out votes where one switch would only have made a tie, because the mayor breaks ties.

## License

MIT

## Look

Loud, like a basketball magazine. `Scoreboard.tsx` sums up each decision, `Paddles.tsx` shows the vote, `Card.tsx` is a trading card for each member with their district's outline, and `Cover.tsx` is the cover art. Every card is the same color so color never hints at a side. Solid black means yes and outlined white means no.

Every vote leads with its plain title, from `council.json`. Labels and buttons say what they do: "Look up a vote," "Compare members," "Show a random vote."
