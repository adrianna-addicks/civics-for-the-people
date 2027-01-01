// Stops the build if any roll call does not match its tally, a vote has no source, or an id, date, vote or name is not valid.
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/council.json', import.meta.url)))
const errors = []

// The only things a vote can say. Keep this the same as Position in src/lib/council.ts.
const ALLOWED = ['yes', 'no', 'abstain', 'absent', 'recused', 'on leave', 'before', 'unrecorded', 'no tie']
const PREFIX = { 'San Antonio': 'sa', Austin: 'au', Houston: 'hou', Dallas: 'dal', 'Fort Worth': 'fw', 'El Paso': 'ep', 'Corpus Christi': 'cc', Laredo: 'lar', McAllen: 'mc', Brownsville: 'bv', Midland: 'mi', Odessa: 'od', Lubbock: 'lub' }
const realDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s
const repeats = (list) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))]

for (const id of repeats(data.votes.map((v) => v.id))) errors.push(`${id}: two votes have this id`)
for (const id of repeats(data.officials.map((o) => o.id))) errors.push(`${id}: two officials have this id`)
for (const o of data.officials) if (!PREFIX[o.city]) errors.push(`${o.id}: unknown city ${o.city}`)
const officialIds = new Set(data.officials.map((o) => o.id))
const past = new Map() // id of a temporary or former member -> who that is

for (const vote of data.votes) {
  const date = realDate(vote.date) ? vote.date : null
  if (!date) errors.push(`${vote.id}: ${vote.date} is not a real date`)
  if (!PREFIX[vote.city]) errors.push(`${vote.id}: unknown city ${vote.city}`)
  else if (!new RegExp(`^${PREFIX[vote.city]}-\\d{4}-\\d\\d-\\d\\d-[a-z0-9-]+$`).test(vote.id)) errors.push(`${vote.id}: the id should start with ${PREFIX[vote.city]}- for ${vote.city}, then the date, then a short name`)
  else if (date && vote.id.slice(PREFIX[vote.city].length + 1, PREFIX[vote.city].length + 11) !== date) errors.push(`${vote.id}: the id does not match the vote's date, ${date}`)

  const roster = data.officials.filter((o) => o.city === vote.city).map((o) => o.id)
  const listed = Object.keys(vote.votes)
  for (const id of roster) if (!listed.includes(id)) errors.push(`${vote.id}: no vote for ${id}`)
  for (const id of listed) if (!roster.includes(id)) errors.push(`${vote.id}: ${id} is not on this council`)

  // Anyone who held a seat that day but is not on the roster has an id of their own, used the same way everywhere.
  const others = [...(vote.temporary ? [vote.temporary] : []), ...(vote.former ?? [])]
  for (const o of others) {
    if (!o.id) errors.push(`${vote.id}: ${o.name} has no id`)
    if (officialIds.has(o.id)) errors.push(`${vote.id}: ${o.id} is already the id of a current official`)
    if (!roster.includes(o.holds)) errors.push(`${vote.id}: ${o.name} is tied to ${o.holds}, who is not on this council`)
    const who = `${o.name}, ${vote.city}`
    if (past.has(o.id) && past.get(o.id) !== who) errors.push(`${vote.id}: ${o.id} means both ${past.get(o.id)} and ${who}`)
    past.set(o.id, who)
  }
  for (const id of repeats(others.map((o) => o.id))) errors.push(`${vote.id}: ${id} is listed twice`)

  for (const [who, v] of [...Object.entries(vote.votes), ...others.map((o) => [o.id, o.vote])]) if (!ALLOWED.includes(v)) errors.push(`${vote.id}: ${who} has "${v}", which is not a vote this site uses`)

  // Tallies include anyone who held a seat that day but is not on the roster now.
  const cast = [...Object.values(vote.votes), ...others.map((o) => o.vote)]
  // Some minutes give a count without naming everyone. Those blanks can make up the difference, never the other way round.
  const blank = cast.filter((v) => v === 'unrecorded').length
  let short = 0
  for (const key of ['yes', 'no', 'abstain']) {
    const gap = vote.tally[key] - cast.filter((v) => v === key).length
    short += Math.max(gap, 0)
    if (gap < 0 || short > blank) errors.push(`${vote.id}: roll call does not match the tally for ${key}`)
  }
  if (!vote.short) errors.push(`${vote.id}: no short title`)
  for (const s of vote.said) {
    if (!roster.includes(s.who) && !others.some((o) => o.id === s.who)) errors.push(`${vote.id}: statement from ${s.who}, who is not on this vote. Use the member's id`)
    if (!s.source?.url) errors.push(`${vote.id}: statement from ${s.who} has no source`)
  }
  if (!vote.sources.length) errors.push(`${vote.id}: no source`)
}

// Each city says how far its records have been read. No vote from city records can be newer than that.
const read = JSON.parse(readFileSync(new URL('../src/data/read-through.json', import.meta.url)))
for (const city of Object.keys(PREFIX)) if (!realDate(read[city]?.through ?? '')) errors.push(`read-through.json: no date for ${city}`)
for (const v of data.votes) if (v.official && read[v.city] && v.date > read[v.city].through) errors.push(`${v.id}: newer than the date in read-through.json for ${v.city}`)

// City numbers: every city in every list, a link next to every source, and a source for every number.
const { stats, topics } = JSON.parse(readFileSync(new URL('../src/data/stats.json', import.meta.url)))
for (const s of stats) for (const city of Object.keys(PREFIX)) {
  const e = s.cities[city]
  if (!e) { errors.push(`stats.json: ${s.key} has nothing for ${city}`); continue }
  if (e.value !== null && (typeof e.value !== 'number' || !e.source)) errors.push(`stats.json: ${s.key} for ${city} needs a number and a source`)
  if (e.source && !/^https:\/\//.test(e.url)) errors.push(`stats.json: ${s.key} for ${city} has a source with no link`)
}
const sorted = new Set(Object.values(topics).flat())
for (const t of new Set(data.votes.map((v) => v.topic))) if (!sorted.has(t)) errors.push(`stats.json: the subject "${t}" is not in a group for the Who voted how page`)

// Every decision named on the Patterns page has to exist, in the right city.
const links = readFileSync(new URL('../src/lib/links-between.ts', import.meta.url), 'utf8')
for (const [id] of links.matchAll(/\b(sa|au|hou|dal|fw|ep|cc|lar|mc|bv|mi|od|lub)-\d{4}-\d\d-\d\d-[a-z0-9-]+/g)) if (!data.votes.some((v) => v.id === id)) errors.push(`links-between.ts: no vote ${id}`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${data.votes.length} roll calls match their tallies.`)
