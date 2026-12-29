/** Compares Austin votes with rows from the city's voting list. `map` is austin-items.json:
 *  members: the city's name for someone -> our id. items: city items a vote covers beyond its own `number`.
 *  known: city items left out on purpose, and why. */
export function compareAustin(votes, rows, map) {
  // The two records use different words for someone who did not vote, so those all count the same.
  const THEIRS = { Yes: 'yes', No: 'no', Abstain: 'abstain', Recused: 'recused', Absent: 'away', 'Off Dais': 'away', Withdrawn: 'away', 'No Action': 'away' }
  const OURS = { yes: 'yes', no: 'no', abstain: 'abstain', recused: 'recused', absent: 'away', 'on leave': 'away', before: 'away' }
  const errors = new Set(), city = new Map()
  for (const r of rows) {
    const who = map.members[r.voter_name], cast = THEIRS[r.vote_cast]
    if (!who) { errors.add(`The city lists ${r.voter_name}, who is not in austin-items.json`); continue }
    if (!cast) { errors.add(`${r.item_id}: the city uses "${r.vote_cast}", which this check does not know`); continue }
    const item = city.get(r.item_id) ?? { votes: {}, about: (r.item_description ?? '').replace(/\s+/g, ' ').slice(0, 110) }
    if (item.votes[who] && item.votes[who] !== cast) errors.add(`${r.item_id}: the city lists ${who} twice, with different votes`)
    item.votes[who] = cast
    city.set(r.item_id, item)
  }

  // "20260924-074 to 20260924-077" means every item between them.
  const numbered = (v) => {
    const all = [...(v.number ?? '').matchAll(/(\d{8})-(\d+)/g)].map((m) => [m[1], Number(m[2])])
    if (!/ to /.test(v.number ?? '')) return all
    const [[day, from], [, to]] = all
    return Array.from({ length: to - from + 1 }, (_, i) => [day, from + i])
  }
  const find = ([day, n]) => [...city.keys()].filter((k) => { const [d, , item] = k.split('_'); return d === day.slice(2) && /^\d+$/.test(item) && Number(item) === n })

  const covered = new Set(Object.keys(map.known)), notListed = []
  let matched = 0, items = 0
  for (const id of Object.keys(map.items)) if (!votes.some((v) => v.id === id)) errors.add(`austin-items.json: no vote ${id}`)
  for (const v of votes) {
    const keys = [...(map.items[v.id] ?? [])]
    let ok = true
    const wrong = (text) => { errors.add(`${v.id}: ${text}`); ok = false }
    for (const n of numbered(v)) {
      const hits = find(n)
      if (hits.length === 1) keys.push(hits[0])
      else wrong(`${hits.length ? 'more than one item' : 'no item'} ${n[0]}-${String(n[1]).padStart(3, '0')} in the city's list`)
    }
    if (!keys.length) { if (ok) notListed.push(`${v.id}: ${v.title}`); continue }
    for (const k of new Set(keys)) {
      covered.add(k)
      if (!city.has(k)) { wrong(`the city's list has no ${k}`); continue }
      items++
      for (const [who, cast] of Object.entries(v.votes)) {
        if (cast === 'unrecorded') continue
        const theirs = city.get(k).votes[who]
        if (theirs !== OURS[cast]) wrong(`${who} is "${cast}" here and "${theirs ?? 'not listed'}" in ${k}`)
      }
    }
    if (ok) matched++
  }

  const missing = [...city].filter(([k, i]) => { const c = Object.values(i.votes); return !covered.has(k) && c.includes('yes') && c.includes('no') }).map(([k, i]) => `${k}: ${i.about}`)
  return { matched, items, notListed, missing, errors: [...errors] }
}
