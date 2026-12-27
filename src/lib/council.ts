import raw from '../data/council.json'
import headlines from '../data/headlines.json'

export type City = 'San Antonio' | 'Austin'
export type Position = 'yes' | 'no' | 'abstain' | 'absent' | 'recused' | 'on leave'
export interface Source { label: string; url: string }
export interface Official { id: string; name: string; city: City; seat: string; status: string | null; statusSource: Source | null }
export interface Statement { who: string; text: string; source: Source }
export interface Vote {
  id: string; city: City; date: string; topic: string | null; title: string; short: string; description: string
  /** Someone who held a seat that day but is not on today's council. */
  temporary?: { name: string; seat: string; holds: string; vote: Position }
  outcome: string; note: string | null; passed: boolean; official: boolean
  tally: { yes: number; no: number; abstain: number }
  /** What kind of action this was, when the record says. */
  instrument: string | null; number: string | null
  didNot: string | null; next: string | null; conflict: string | null; checked: string | null
  votes: Record<string, Position>; said: Statement[]; sources: Source[]
}

/** Officials are listed mayor first, then by district. That order is used everywhere. */
export const data = raw as unknown as { asOf: string; officials: Official[]; votes: Vote[] }

const isMayor = (id: string) => data.officials.find((o) => o.id === id)?.seat === 'Mayor'

/** Names as shown on the page. A mayor always carries the title. */
export const called = (id: string) => (isMayor(id) ? `Mayor ${id}` : id)
export const fullName = (o: Official) => (o.seat === 'Mayor' ? `Mayor ${o.name}` : o.name)
export const seatLabel = (o: Official) => (o.seat === 'Mayor' ? 'Elected citywide' : o.seat)

export const CITIES: City[] = ['San Antonio', 'Austin']

/** Sets the city's color for everything inside. */
export const cityClass = (c: City) => (c === 'Austin' ? 'city-atx' : 'city-sa')

export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')

const took = (p: Position) => p === 'yes' || p === 'no' || p === 'abstain'

/** Same position on votes where both members took one. */
export function agreement(a: string, b: string, votes: Vote[]) {
  const shared = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  const same = shared.filter((v) => v.votes[a] === v.votes[b]).length
  return { same, shared: shared.length, rate: shared.length ? same / shared.length : 0 }
}

/** How a seat voted, counting whoever held it that day. */
export const seatVote = (v: Vote, id: string): Position => (v.temporary?.holds === id ? v.temporary.vote : v.votes[id])

export const kindOf = (p: Position) => (took(p) ? p : 'absent') as 'yes' | 'no' | 'abstain' | 'absent'

/** A vote can fail with more yes than no votes, so those also say how many abstained. */
export const result = (v: Vote) => `${v.passed ? 'Passed' : 'Failed'} ${v.tally.yes}\u2060–\u2060${v.tally.no}${!v.passed && v.tally.yes > v.tally.no && v.tally.abstain ? `, ${v.tally.abstain} abstained` : ''}`

/** The magazine headline. The plain title is always shown with it. */
export const headline = (v: Vote) => (headlines as Record<string, string>)[v.id] ?? v.title

export const describe = (p: Position) =>
  ({ yes: 'Voted yes', no: 'Voted no', abstain: 'Abstained', absent: 'Did not vote', recused: 'Recused', 'on leave': 'On leave' })[p]

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const month = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][m - 1]
  return `${month}\u00a0${d}, ${y}`
}

export type Evidence = 'twice' | 'once' | 'provisional' | 'conflict'

export const evidenceOf = (v: Vote): Evidence => (v.conflict ? 'conflict' : !v.official ? 'provisional' : v.checked ? 'twice' : 'once')

export const EVIDENCE: Record<Evidence, { label: string; means: string }> = {
  twice: { label: 'City record, checked twice', means: 'The roll call comes from city minutes or a vote sheet and was read again on a second pass.' },
  once: { label: 'City record, checked once', means: 'The roll call comes from city minutes or a vote sheet. A second reading is still to do.' },
  provisional: { label: 'Provisional, from news', means: 'The city has not posted its minutes. The roll call comes from news coverage and may change.' },
  conflict: { label: 'Records disagree', means: 'Two sources say different things. Both are shown and the difference is explained.' },
}

export const byCity = (city: City) => data.votes.filter((v) => v.city === city).sort((a, b) => b.date.localeCompare(a.date))
export const membersOf = (city: City) => data.officials.filter((o) => o.city === city)
export const meetings = (votes: Vote[]) => new Set(votes.map((v) => v.date)).size
export const districtNumber = (o: Official) => Number(o.seat.match(/District (\d+)/)?.[1] ?? 0)

/** San Antonio's addresses came first, so they stay as plain numbers. */
export const districtPath = (city: City, n: number) => `/districts/${city === 'Austin' ? 'austin-' : ''}${n}`

export function sharedVotes(a: string, b: string, votes: Vote[]) {
  const both = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  return { same: both.filter((v) => v.votes[a] === v.votes[b]).length, shared: both.length, days: meetings(both) }
}
export const strength = (shared: number) => (shared < 10 ? 'Thin evidence' : shared < 30 ? 'Limited evidence' : 'Stronger evidence')

/** Yes and no votes where the member ended up on the other side of the result. */
export function outvoted(id: string) {
  const city = data.officials.find((o) => o.id === id)!.city
  const cast = byCity(city).filter((v) => v.votes[id] === 'yes' || v.votes[id] === 'no')
  return { lost: cast.filter((v) => (v.votes[id] === 'yes') !== v.passed).length, of: cast.length }
}
