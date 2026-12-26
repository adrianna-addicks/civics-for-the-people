# Civics for the People

How San Antonio and Austin city council members vote on the issues that divide them.

Live site: https://civics-for-the-people-xfny.vercel.app

## What it shows

- **The roll call.** Every member's vote on every listed item. Members who vote alike sit next to each other. Choose a name to compare everyone with that person.
- **Who votes together.** Members placed by how often they agree.
- **Member by member.** How often each person's side won, what they have said, and the source.
- **Where positions moved.** Documented changes, with the reason the member gave.

Two members agree when both vote yes, both vote no, or both abstain. Absences do not count. There are no ideology, influence, or contradiction scores.

## Data

Everything is in `src/data/council.json`. Each vote has the full roll call and links to its sources. `"official": true` means every vote came from city minutes or a vote sheet.

To add a vote, copy an existing entry, fill in all 11 members, and run `npm run check`. The check also runs before every build, and the build stops if a roll call does not match its tally or has no source.

These are selected split votes, not a full voting record.

## Run it

```bash
npm install
npm run dev
```

Pushing to `main` deploys to Vercel.

## License

MIT
