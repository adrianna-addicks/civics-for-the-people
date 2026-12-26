# Civics for the People

How San Antonio and Austin city council members vote on the issues that divide them.

Live site: https://civics-for-the-people-xfny.vercel.app

## What it shows

- **The threads between them.** Members in a ring, in district order, joined when they vote alike. Switch issues to see the threads change. Position on the ring means nothing.
- **The Spurs arena, vote by vote.** The money, each vote, and what members said at the time.
- **The roll call.** Every member's vote on every listed item. Open a vote for details and statements.
- **Member by member.** What each person said beside how they voted.

Votes and members have their own addresses, such as `#sa-2026-08-17-ballot` and `#member-galvan`.

Two members agree when both vote yes, both vote no, or both abstain. Absences do not count. There are no win rates and no ideology, influence, or contradiction scores.

## Data

Everything is in `src/data/council.json`. Each vote has the full roll call and links to its sources. `"official": true` means every vote came from city minutes or a vote sheet.

To add a vote, copy an existing entry, fill in all 11 members, and run `npm run check`. The check also runs before every build, and the build stops if a roll call does not match its tally or has no source.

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
