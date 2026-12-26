import raw from '../data/council.json'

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
  votes: Record<string, Position>; said: Statement[]; sources: Source[]
}
export interface Step {
  date: string | null; title: string; money: string | null; text: string; voteId: string | null; sources: Source[]
}

/** Officials are listed mayor first, then by district. That order is used everywhere. */
export const data = raw as unknown as { asOf: string; officials: Official[]; votes: Vote[]; arena: Step[] }

const isMayor = (id: string) => data.officials.find((o) => o.id === id)?.seat === 'Mayor'

/** Names as shown on the page. A mayor always carries the title. */
export const called = (id: string) => (isMayor(id) ? `Mayor ${id}` : id)
export const fullName = (o: Official) => (o.seat === 'Mayor' ? `Mayor ${o.name}` : o.name)
export const seatLabel = (o: Official) => (o.seat === 'Mayor' ? 'Elected citywide' : o.seat)

export const CITIES: City[] = ['San Antonio', 'Austin']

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

export const result = (v: Vote) => `${v.passed ? 'Passed' : 'Failed'} ${v.tally.yes}\u2060–\u2060${v.tally.no}`

export const describe = (p: Position) =>
  ({ yes: 'Voted yes', no: 'Voted no', abstain: 'Abstained', absent: 'Did not vote', recused: 'Recused', 'on leave': 'On leave' })[p]

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const month = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][m - 1]
  return `${month}\u00a0${d}, ${y}`
}
