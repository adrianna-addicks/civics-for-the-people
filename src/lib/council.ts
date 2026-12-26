import raw from '../data/council.json'

export type City = 'San Antonio' | 'Austin'
export type Position = 'yes' | 'no' | 'abstain' | 'absent' | 'recused' | 'on leave'
export interface Source { label: string; url: string }
export interface Official {
  id: string; name: string; city: City; seat: string; status: string | null; statusSource: Source | null
  label: string | null; labelSource: string | null
  statements: { text: string; source: Source }[]
}
export interface Vote {
  id: string; city: City; date: string; title: string; description: string; outcome: string
  note: string | null; passed: boolean; official: boolean
  tally: { yes: number; no: number; abstain: number }
  votes: Record<string, Position>; sources: Source[]
}
export interface Shift {
  official: string; city: City; steps: string[]; reason: string; sources: Source[]
}

export const data = raw as unknown as { asOf: string; officials: Official[]; votes: Vote[]; shifts: Shift[] }

export const CITIES: City[] = ['San Antonio', 'Austin']

const took = (p: Position) => p === 'yes' || p === 'no' || p === 'abstain'

/** Same position on votes where both members took one. */
export function agreement(a: string, b: string, votes: Vote[]) {
  const shared = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  const same = shared.filter((v) => v.votes[a] === v.votes[b]).length
  return { same, shared: shared.length, rate: shared.length ? same / shared.length : 0 }
}

/** Yes on something that passed, or no on something that failed. */
export function winning(id: string, votes: Vote[]) {
  const cast = votes.filter((v) => v.votes[id] === 'yes' || v.votes[id] === 'no')
  return { won: cast.filter((v) => (v.votes[id] === 'yes') === v.passed).length, cast: cast.length }
}

/** Orders members between the two who agree least, so voting blocs sit side by side. */
export function orderByAgreement(officials: Official[], votes: Vote[]) {
  let poles: [string, string] = [officials[0].id, officials[1].id]
  let lowest = 2
  for (const a of officials) for (const b of officials) {
    if (a.id >= b.id) continue
    const { rate, shared } = agreement(a.id, b.id, votes)
    if (shared >= votes.length / 2 && rate < lowest) { lowest = rate; poles = [a.id, b.id] }
  }
  const at = (id: string, pole: string) => (id === pole ? 1 : agreement(id, pole, votes).rate)
  const lean = (id: string) => at(id, poles[0]) - at(id, poles[1])
  return [...officials].sort((x, y) => lean(y.id) - lean(x.id) || x.id.localeCompare(y.id))
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const month = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][m - 1]
  return `${month}\u00a0${d}, ${y}`
}
