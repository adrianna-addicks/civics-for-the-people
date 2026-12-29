// Stops the build if any roll call does not match its tally, or a vote has no source.
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/council.json', import.meta.url)))
const errors = []

for (const vote of data.votes) {
  const roster = data.officials.filter((o) => o.city === vote.city).map((o) => o.id)
  const listed = Object.keys(vote.votes)
  for (const id of roster) if (!listed.includes(id)) errors.push(`${vote.id}: no vote for ${id}`)
  for (const id of listed) if (!roster.includes(id)) errors.push(`${vote.id}: ${id} is not on this council`)

  // Tallies include anyone who held a seat that day but is not on the roster now.
  const cast = [...Object.values(vote.votes), vote.temporary?.vote, ...(vote.former ?? []).map((f) => f.vote)]
  // Some minutes give a count without naming everyone. Those blanks can make up the difference, never the other way round.
  const blank = cast.filter((v) => v === 'unrecorded').length
  let short = 0
  for (const key of ['yes', 'no', 'abstain']) {
    const gap = vote.tally[key] - cast.filter((v) => v === key).length
    short += Math.max(gap, 0)
    if (gap < 0 || short > blank) errors.push(`${vote.id}: roll call does not match the tally for ${key}`)
  }
  if (!vote.short) errors.push(`${vote.id}: no short title`)
  for (const s of vote.said) if (!(roster.includes(s.who) || (vote.former ?? []).some((f) => f.name === s.who)) || !s.source?.url) errors.push(`${vote.id}: statement from ${s.who} is not attributable`)
  if (!vote.sources.length) errors.push(`${vote.id}: no source`)
}

// Every decision named on the Patterns page has to exist, in the right city.
const links = readFileSync(new URL('../src/lib/links-between.ts', import.meta.url), 'utf8')
for (const [id] of links.matchAll(/\b(sa|au|hou|dal|fw|ep|lar|mc|bv|mi|od)-\d{4}-\d\d-\d\d-[a-z0-9-]+/g)) if (!data.votes.some((v) => v.id === id)) errors.push(`links-between.ts: no vote ${id}`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${data.votes.length} roll calls match their tallies.`)
