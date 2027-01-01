import raw from '../data/council.json'

export type City = 'San Antonio' | 'Austin' | 'Houston' | 'Dallas' | 'Fort Worth' | 'El Paso' | 'Corpus Christi' | 'Laredo' | 'McAllen' | 'Brownsville' | 'Midland' | 'Odessa' | 'Lubbock'
export type Position = 'yes' | 'no' | 'abstain' | 'absent' | 'recused' | 'on leave' | 'before' | 'unrecorded' | 'no tie'
export interface Source { label: string; url: string }
export interface Official { id: string; name: string; city: City; seat: string; status: string | null; statusSource: Source | null }
/** `who` is always an id: an official’s, or the `id` of a temporary or former member on that vote. */
export interface Statement { who: string; text: string; source: Source }
export interface Vote {
  id: string; city: City; date: string; topic: string | null; title: string; short: string; description: string
  /** Someone who held a seat that day but is not on today's council. */
  temporary?: { id: string; name: string; seat: string; holds: string; vote: Position }
  /** People who held a seat that day and have since been replaced. `holds` is whoever has the seat now. */
  former?: { id: string; name: string; seat: string; holds: string; vote: Position }[]
  /** Yes votes required, when it is not the usual number. */
  needed?: number
  outcome: string; note: string | null; passed: boolean; official: boolean
  tally: { yes: number; no: number; abstain: number }
  /** What kind of action this was, when the record says. */
  instrument: string | null; number: string | null
  didNot: string | null; next: string | null; conflict: string | null; checked: string | null
  /** Where the follow-up comes from, a short status for the After the vote page, and a later vote that settled it. */
  nextSources?: Source[]; nextStatus?: string; nextVote?: string
  /** The day this roll call was compared with the city’s own voting list and matched. See scripts/check-austin.mjs. */
  cityList?: string
  votes: Record<string, Position>; said: Statement[]; sources: Source[]
}

/** Officials are listed mayor first, then by district. That order is used everywhere. */
export const data = raw as unknown as { asOf: string; officials: Official[]; votes: Vote[] }

/** El Paso’s mayor votes only when council ties. */
export const TIES_ONLY: City[] = ['El Paso']
export const tiesOnly = (o: Official) => o.seat === 'Mayor' && TIES_ONLY.includes(o.city)

export const isMayor = (id: string) => data.officials.find((o) => o.id === id)?.seat === 'Mayor'

/** Names as shown on the page. A mayor always carries the title. */
export const called = (id: string) => (isMayor(id) ? `Mayor ${id}` : id)
export const fullName = (o: Official) => (o.seat === 'Mayor' ? `Mayor ${o.name}` : o.name)
export const seatLabel = (o: Official) => (o.seat === 'Mayor' ? 'Elected citywide' : isAtLarge(o) ? `${o.seat.replace('At-Large', 'At-large').replace(' Position', ', position')}, elected citywide` : o.seat)
export const isAtLarge = (o: Official) => o.seat.startsWith('At-Large')

export const CITIES: City[] = ['San Antonio', 'Austin', 'Houston', 'Dallas', 'Fort Worth', 'El Paso', 'Corpus Christi', 'Laredo', 'McAllen', 'Brownsville', 'Midland', 'Odessa', 'Lubbock']

/** Sets the city's color for everything inside. */
export const cityClass = (c: City) => ({ 'San Antonio': 'city-sa', Austin: 'city-atx', Houston: 'city-hou', Dallas: 'city-dal', 'Fort Worth': 'city-ftw', 'El Paso': 'city-elp', 'Corpus Christi': 'city-cc', Laredo: 'city-lar', McAllen: 'city-mca', Brownsville: 'city-bro', Midland: 'city-mid', Odessa: 'city-ode', Lubbock: 'city-lub' })[c]

/** A city's own front page. */
export const cityPath = (c: City) => `/cities/${slug(c)}`

export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')

const took = (p: Position) => p === 'yes' || p === 'no' || p === 'abstain'

/** Same position on votes where both members took one. */
export function agreement(a: string, b: string, votes: Vote[]) {
  const shared = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  const same = shared.filter((v) => v.votes[a] === v.votes[b]).length
  return { same, shared: shared.length, rate: shared.length ? same / shared.length : 0 }
}

/** Whoever sat in this member's seat that day, if it was someone else. */
export function standIn(v: Vote, id: string) {
  if (v.temporary?.holds === id) return { ...v.temporary, as: ', a temporary member' }
  const f = v.former?.find((x) => x.holds === id)
  return f ? { ...f, as: '' } : null
}

/** How a seat voted, counting whoever held it that day. */
export const seatVote = (v: Vote, id: string): Position => standIn(v, id)?.vote ?? v.votes[id]

export const kindOf = (p: Position) => (took(p) ? p : 'absent') as 'yes' | 'no' | 'abstain' | 'absent'

/** Some laws need more than one vote. This says when the vote on file was not the last one. */
export const stageOf = (v: Vote) => (v.passed && /first (of two votes|vote)\b|ahead to a final vote/.test(v.outcome) ? 'first' : v.passed && /second of three votes/.test(v.outcome) ? 'second' : null)

/** Whether this site knows what came after a vote that passed. Failed votes have nothing to follow. */
export type FollowUp = 'found' | 'none' | 'open'
export const FOLLOW: Record<FollowUp, { label: string; means: string }> = {
  found: { label: 'Follow-up found', means: 'The page says what happened after the vote. Most link to a source or to the later vote. Some only say how a later step in the same decision came out.' },
  none: { label: 'Checked, nothing found', means: 'The city’s later votes or news coverage were searched for this one, and nothing turned up.' },
  open: { label: 'No follow-up yet', means: 'Nothing is on file. Not every one of these was searched on its own, so something may have happened.' },
}
export const followUp = (v: Vote): FollowUp | null => (!v.passed ? null : !v.next ? 'open' : /^No (later council vote|new police report|data center)/.test(v.next) ? 'none' : 'found')
/** How many of a list's passed votes have a follow-up. */
export const followCount = (votes: Vote[]) => ({ found: votes.filter((v) => followUp(v) === 'found').length, none: votes.filter((v) => followUp(v) === 'none').length, open: votes.filter((v) => followUp(v) === 'open').length, passed: votes.filter((v) => v.passed).length })

/** The result with everyone counted: yes, no, and anyone who abstained or was recused. */
export const sat = (v: Vote) => { const n = neither(v); return [n.abstained && `${n.abstained} abstained`, n.recused && `${n.recused} recused`].filter(Boolean).join(', ') }
export const result = (v: Vote) => `${v.passed ? (stageOf(v) ? `Passed a ${stageOf(v)} vote` : 'Passed') : 'Failed'} ${v.tally.yes}\u2060–\u2060${v.tally.no}${sat(v) && `, ${sat(v)}`}`

/** For motions to wait, refuse or undo something, says what a yes vote meant. */
export const yesMeant = (v: Vote) => (/^(Turn down|Keep the airport|Keep WestStar|Keep parking|Refuse|Reject|Deny|Drop|Wait|Put off|Postpone|Delay|Stop|Hold the|Take .* (out|off)|Pause|Let old|No objection)/.test(v.title) && !v.title.startsWith('No ') ? `A yes vote was a vote to ${v.title[0].toLowerCase()}${v.title.slice(1)}.` : null)

export const describe = (p: Position) =>
  ({ yes: 'Voted yes', no: 'Voted no', abstain: 'Abstained', absent: 'Did not vote', recused: 'Recused', 'on leave': 'On leave', before: 'Not on council yet', unrecorded: 'Vote not recorded', 'no tie': 'No tie to break' })[p]

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const month = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][m - 1]
  return `${month}\u00a0${d}, ${y}`
}

export type Evidence = 'twice' | 'once' | 'provisional' | 'conflict'

export const evidenceOf = (v: Vote): Evidence => (v.conflict ? 'conflict' : !v.official ? 'provisional' : v.checked ? 'twice' : 'once')

export const EVIDENCE: Record<Evidence, { label: string; means: string }> = {
  twice: { label: 'City record, checked twice', means: 'The roll call comes from city minutes, a vote sheet or an online voting record and was read a second time for this site.' },
  once: { label: 'City record, checked once', means: 'The roll call comes from city minutes, a vote sheet or an online voting record. A second check is still to do.' },
  provisional: { label: 'Provisional, from news', means: 'The city has not posted its minutes. The roll call comes from news coverage and may change.' },
  conflict: { label: 'Records disagree', means: 'Two sources say different things. Both are shown and the difference is explained.' },
}

export const byCity = (city: City) => data.votes.filter((v) => v.city === city).sort((a, b) => b.date.localeCompare(a.date))
export const membersOf = (city: City) => data.officials.filter((o) => o.city === city)
/** The Valley cities call their council a commission. */
export const bodyOf = (city: City) => (city === 'McAllen' || city === 'Brownsville' ? 'City Commission' : 'City Council')
export const meetings = (votes: Vote[]) => new Set(votes.map((v) => v.date)).size
/** Houston names its districts by letter. They are counted the same way here, A as 1. */
export const districtNumber = (o: Official) => { const at = o.seat.match(/^District (\w+)/)?.[1]; return !at ? 0 : /\d/.test(at) ? Number(at) : at.charCodeAt(0) - 64 }
/** What the district is called: 3 in most cities, C in Houston. */
export const districtName = (city: City, n: number) => (city === 'Houston' ? String.fromCharCode(64 + n) : String(n))

/** San Antonio's addresses came first, so they stay as plain numbers. */
export const districtPath = (city: City, n: number) => `/districts/${city === 'San Antonio' ? '' : `${slug(city)}-`}${districtName(city, n).toLowerCase()}`
/** The page that lists everyone on one council. */
export const councilPath = (city: City) => (city === 'San Antonio' ? '/districts' : `/districts#${slug(city)}`)
/** Fort Worth starts at District 2, because the mayor holds Place 1. */
export const firstDistrict = (city: City) => (city === 'Fort Worth' ? 2 : 1)
export const districtCount = (city: City) => membersOf(city).filter((o) => districtNumber(o)).length

/** Yes votes it took to pass. San Antonio and Austin need six of eleven. Laredo needs five, however many show up. Corpus Christi needs five for a law or resolution, and more yes than no for a motion. Lubbock needs four, however many show up. Everywhere else it is more than half of those voting. */
export const needed = (v: Vote) => v.needed ?? (v.city === 'San Antonio' || v.city === 'Austin' ? 6 : v.city === 'Laredo' ? 5 : v.city === 'Lubbock' ? 4 : v.city === 'Corpus Christi' ? (/^(Ordinance|Resolution|Rezoning)$/.test(v.instrument ?? '') ? 5 : Math.floor((v.tally.yes + v.tally.no) / 2) + 1) : Math.floor((v.tally.yes + v.tally.no + v.tally.abstain) / 2) + 1)
/** True when one member switching sides would have changed the result. In El Paso, a switch that makes a tie goes to the mayor, so only a one-vote gap counts. */
export const byOne = (v: Vote) => (TIES_ONLY.includes(v.city) ? Math.abs(v.tally.yes - v.tally.no) === 1 : v.tally.yes === needed(v) - (v.passed ? 0 : 1))
/** Said on failed votes that needed more than the usual yes votes, or got more yes than no. */
export const shortOf = (v: Vote) => (!v.passed && (v.needed || v.tally.yes > v.tally.no) ? `Needed ${needed(v)} yes votes` : null)
/** True when the outcome says something the result and the description do not. */
export const tells = (v: Vote) => !/^(Passed|Failed|Approved|Both passed|Both failed|All passed)( it| both)?\.$/.test(v.outcome)

/** Everyday words for things the city calls something else. */
const ALSO: Record<string, string[]> = { homelessness: ['homeless', 'encampment'], homeless: ['encampment'], dei: ['diversity'], cops: ['police'], immigration: ['ice', 'immigrant'], trash: ['garbage', 'waste'], taxes: ['tax'], apartments: ['apartment', 'housing'], airbnb: ['short-term rental'], stadium: ['arena'], bus: ['transit'], cameras: ['camera'] }
const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
/** Votes that match every word typed. Words match from their start, so "ice" does not find "police". */
export function search(votes: Vote[], typed: string) {
  const words = fold(typed).split(/[^a-z0-9$.-]+/).filter(Boolean)
  if (!words.length) return votes
  const tests = words.map((w) => {
    const stem = w.length > 5 ? w.replace(/(ness|ing|ies|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w
    return [stem, ...(ALSO[w] ?? [])].map((x) => new RegExp(`(^|[^a-z0-9])${x.replace(/[.$]/g, '\\$&')}${x.length < 4 ? '($|[^a-z0-9])' : ''}`))
  })
  return votes.filter((v) => { const text = fold([v.title, v.short, v.description, v.topic, v.note, v.outcome].join(' ')); return tests.every((any) => any.some((t) => t.test(text))) })
}

export function sharedVotes(a: string, b: string, votes: Vote[]) {
  const both = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  return { same: both.filter((v) => v.votes[a] === v.votes[b]).length, shared: both.length, days: meetings(both) }
}
export const strength = (shared: number) => (shared < 10 ? 'Under 10' : shared < 30 ? '10 to 29' : '30 or more')

/** Yes and no votes that did not match the result. */
export function outvoted(id: string) {
  const city = data.officials.find((o) => o.id === id)!.city
  const cast = byCity(city).filter((v) => v.votes[id] === 'yes' || v.votes[id] === 'no')
  return { lost: cast.filter((v) => (v.votes[id] === 'yes') !== v.passed).length, of: cast.length }
}

/** One sentence for each seat that someone else held on the day of a vote. */
export const heldBy = (v: Vote) => [
  ...(v.temporary ? [`${v.temporary.seat} was held that day by a temporary member, ${v.temporary.name}.`] : []),
  ...(v.former ?? []).map((f) => `${f.seat} was held then by ${f.name}, who has since left council.`),
]

/** Votes held before a member joined council, or while someone else held the seat. */
export const beforeJoining = (v: Vote, id: string) => v.votes[id] === 'before' || !!standIn(v, id)

/** Votes two members need in common before they are compared: five, or half of a short list. */
export const enough = (votes: Vote[]) => Math.min(5, Math.ceil(votes.length / 2))

/** Subjects in a list of votes, the busiest first. */
export function topicsOf(votes: Vote[]): string[] {
  const n = new Map<string, number>()
  for (const v of votes) if (v.topic) n.set(v.topic, (n.get(v.topic) ?? 0) + 1)
  return [...n].sort((a, b) => b[1] - a[1]).map(([t]) => t)
}

/** How many recorded votes were read to find the ones listed here, and how many had a no. Both are rounded counts from the search.
 *  Update them with the matching paragraph on the methods page. El Paso’s total was not counted. */
export const SEARCHED: Partial<Record<City, { no: number; of: number; exact?: boolean; all?: boolean }>> = {
  'San Antonio': { no: 80, of: 1450 }, Austin: { no: 180, of: 3300 }, Houston: { no: 100, of: 5700 }, Dallas: { no: 140, of: 1850 }, 'Fort Worth': { no: 40, of: 1500 },
  'Corpus Christi': { no: 200, of: 1200 }, Laredo: { no: 55, of: 1240, exact: true }, McAllen: { no: 35, of: 900 }, Brownsville: { no: 35, of: 1000 }, Midland: { no: 36, of: 700 }, Odessa: { no: 19, of: 770, exact: true }, Lubbock: { no: 86, of: 428, exact: true, all: true },
}
/** One plain sentence on how many votes had a no, for any page that shows a city’s votes. */
/** Why Mayor Johnson’s total is 92 when Dallas has 131 votes listed. */
export const ONLY_CAST = '“Their way” counts only the times they said yes or no, so votes they missed or sat out aren’t in it.'
export function howCommon(city: City) {
  const s = SEARCHED[city], here = byCity(city).length
  return s ? `${s.exact ? '' : 'About '}${s.no} of ${s.all ? '' : 'roughly '}${s.of.toLocaleString('en-US')} recorded ${city} votes got a no, or about ${Math.round((100 * s.no) / s.of)}%.${s.no - here >= 5 ? ` There are ${here} here, mostly because repeats and votes that go together are listed once.` : ''}` : `Most ${city} votes don’t get a no. The full number was not counted.`
}

/** What the two in-between answers mean, in the words used everywhere on the site. */
export const ABSTAINED = 'Abstained means they were there but didn’t say yes or no.'
export const RECUSED = 'Recused means they stepped out of the vote, usually because of a conflict of interest.'
/** Abstained and recused on one vote, counting whoever held each seat that day, with the meaning of each word that applies. */
export function neither(v: Vote) {
  const cast = membersOf(v.city).map((o) => seatVote(v, o.id)), n = (p: Position) => cast.filter((x) => x === p).length
  const abstained = v.tally.abstain, recused = n('recused')
  const says = [abstained && ABSTAINED, recused && RECUSED].filter(Boolean) as string[]
  return { abstained, recused, says: says.length ? `${says.join(' ')} ${says.length > 1 ? 'Neither one is' : 'That’s not'} a no.` : null }
}
