# Civics for the People

How San Antonio and Austin city council members vote on the issues that divide them.

Live site: https://civics-for-the-people-xfny.vercel.app

## What it shows

- **Where the votes come from.** A San Antonio district map colored by each member's vote. Choose a district to follow its member.
- **Follow one member.** Every vote in date order: how the member voted, whether council decided the same way, and who voted with them.
- **The threads between them.** Members in a ring, in district order, joined when they vote alike. Switch issues to see the threads change. Position on the ring means nothing.
- **The Spurs arena, vote by vote.** The money, each vote, and what members said at the time.
- **The roll call.** Every member's vote on every listed item. Open a vote to see how close it came to six and why members voted as they did.
- **Member by member.** What each person said beside how they voted.
- **How would you have voted?** Five San Antonio votes as a quiz, at `/quiz`.

Votes and members have their own addresses, such as `#sa-2026-08-17-ballot` and `#member-galvan`.

Two members agree when both vote yes, both vote no, or both abstain. Absences do not count. The member view counts how often council decided the way a member voted on these selected votes; it is not a score. There are no ideology, influence or contradiction scores.

## Data

Everything is in `src/data/council.json`. Each vote has the full roll call and links to its sources. `"official": true` means every vote came from city minutes or a vote sheet.

To add a vote, copy an existing entry, fill in all 11 members, and run `npm run check`. The check also runs before every build, and the build stops if a roll call does not match its tally or has no source.

`short` is the label used on the map and the line. `temporary` records a vote cast by someone who held a seat that day but is not on today's council. District shapes are in `src/lib/districts.ts`.

Statements go in a vote's `said` list, with who said it and a source. The steps of the arena story are in `arena`.

A vote is listed when members split on a covered subject and a named roll call could be found. Votes at one meeting on the same subject with the same split are listed once. This is not a full voting record.

## Run it

```bash
npm install
npm run dev
```

Pushing to `main` deploys to Vercel.

## License

MIT
