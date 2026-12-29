// Writes the files people can download, from the same data the pages use. Runs before each build.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/council.json', import.meta.url)))
const dir = new URL('../public/data/', import.meta.url)
const people = new Map(data.officials.map((o) => [o.id, o]))
const cell = (x) => { const s = String(x ?? ''); return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s }
const rows = [['vote_id', 'city', 'date', 'title', 'subject', 'result', 'yes', 'no', 'abstain', 'person', 'seat', 'vote', 'link', 'sources']]
for (const v of [...data.votes].sort((a, b) => a.city.localeCompare(b.city) || b.date.localeCompare(a.date) || a.id.localeCompare(b.id))) {
  const add = (name, seat, vote) => rows.push([v.id, v.city, v.date, v.title, v.topic ?? 'Other', v.passed ? 'passed' : 'failed', v.tally.yes, v.tally.no, v.tally.abstain, name, seat, vote, `https://www.civicsforthepeople.org/decisions/${v.id}`, v.sources.map((s) => s.url).join(' ')])
  // "before" means not on council yet. Whoever held the seat then has a row of their own.
  for (const [id, vote] of Object.entries(v.votes)) if (vote !== 'before') add(people.get(id).name, people.get(id).seat, vote === 'unrecorded' ? 'not recorded' : vote === 'no tie' ? 'no tie to break' : vote)
  for (const o of [...(v.temporary ? [v.temporary] : []), ...(v.former ?? [])]) add(o.name, o.seat, o.vote === 'unrecorded' ? 'not recorded' : o.vote)
}
mkdirSync(dir, { recursive: true })
writeFileSync(new URL('votes.csv', dir), `\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\r\n')}\r\n`)
writeFileSync(new URL('votes.json', dir), JSON.stringify(data))
console.log(`Download files have ${data.votes.length} votes and ${rows.length - 1} rows.`)
