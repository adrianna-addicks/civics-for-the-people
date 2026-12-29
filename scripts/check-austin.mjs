// Optional. Compares Austin votes here with the city's own voting list, member by member. Needs the internet.
// Run it with: npm run check:austin
// The city says its approved minutes are the official record, so read the minutes before changing anything this finds.
import { readFileSync } from 'node:fs'
import { compareAustin } from './compare-austin.mjs'

const API = 'https://data.austintexas.gov/resource/3c89-i35a.json'
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)))
const votes = read('../src/data/council.json').votes.filter((v) => v.city === 'Austin')
const first = votes.map((v) => v.date).sort()[0]

const rows = []
try {
  for (let page = 0; ; page++) {
    const query = new URLSearchParams({ $where: `meeting_date >= '${first}'`, $order: 'vote_id', $limit: '50000', $offset: String(page * 50000) })
    const res = await fetch(`${API}?${query}`, { signal: AbortSignal.timeout(120000) })
    if (!res.ok) throw new Error(`the city's site answered ${res.status}`)
    const got = await res.json()
    rows.push(...got)
    if (got.length < 50000) break
  }
  if (!rows.length) throw new Error('the city sent back an empty list')
} catch (e) {
  console.error(`Could not get Austin's voting list, so nothing was checked: ${e.message}`)
  process.exit(2)
}

const r = compareAustin(votes, rows, read('./austin-items.json'))
console.log(`${r.matched} of ${votes.length} Austin votes match the city's list, covering ${r.items} city items.`)
if (r.notListed.length) console.log(`\n${r.notListed.length} could not be compared. The city's list has one result per item, so most changes made along the way are not in it:\n${r.notListed.map((x) => `  ${x}`).join('\n')}`)
if (r.missing.length) console.log(`\nThe city's list has these votes with a yes and a no that are not tied to a vote here:\n${r.missing.map((x) => `  ${x}`).join('\n')}`)
if (r.errors.length) console.log(`\nDoes not match:\n${r.errors.map((x) => `  ${x}`).join('\n')}`)
if (!r.errors.length && !r.missing.length) console.log('\nNothing to fix.')
process.exitCode = r.errors.length || r.missing.length ? 1 : 0
