import { byCity, called, data, describe, membersOf, seatVote, sharedVotes, type City, type Vote } from './council'

/** The same five votes for every member of a council, and the same five as the quiz, so nobody's list is hand-picked. */
export const BIG: Record<City, [id: string, name: string, about: string][]> = {
  'San Antonio': [
    ['sa-2026-08-17-ballot', 'Arena money on the ballot', 'putting the city’s arena money on the ballot'],
    ['sa-2026-09-17-budget', '2027 budget and tax increase', 'the 2027 budget and property tax increase'],
    ['sa-2026-09-17-police', '10 more police officers', 'adding 10 more police officers'],
    ['sa-2026-10-29-dc', 'Council approval for every data center', 'making every new data center get council approval'],
    ['sa-2026-12-17-abolish', 'Ask Congress to abolish ICE', 'asking Congress to abolish ICE'],
  ],
  Austin: [
    ['au-2026-07-23-dogshead', 'Dog’s Head tax zone', 'a special tax zone for the Dog’s Head development'],
    ['au-2026-08-04-bond', 'Parks and libraries bond', 'getting a parks and libraries bond ready for the ballot'],
    ['au-2026-08-12-911', 'Move 911 calls out of police', 'moving 911 calls out of the police department'],
    ['au-2026-08-12-reserves', 'Use savings for library contracts', 'using city savings to avoid a cut to library contracts'],
    ['au-2026-08-12-budget', '2026-27 budget', 'the 2026-27 budget'],
  ],
}

const ABOUT: Record<string, string> = { Arena: 'the arena', Budget: 'the budget', 'Council rules': 'council rules', 'Data centers': 'data centers', Housing: 'housing', Immigration: 'immigration', Development: 'development', '911 dispatch': '911 dispatch' }
const list = (n: string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`)
const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`)

export interface Point { lead: string; rest: string; votes?: Vote[] }
export interface Facts { won: string; close: string | null; alone: Vote[]; most: string; least: string; best: string | null; worst: string | null }
export interface Stand { title: string; word: string; link: string; about: string; why: string | null; vote: Vote }

/** Plain sentences worked out from the roll calls. Every member gets the same questions, asked the same way. */
export function takeaways(id: string): { points: Point[]; stands: Stand[]; facts: Facts } {
  const me = data.officials.find((o) => o.id === id)!, name = called(id)
  const votes = byCity(me.city), others = membersOf(me.city).filter((o) => o.id !== id)
  const sided = votes.filter((v) => v.votes[id] === 'yes' || v.votes[id] === 'no')
  const won = (v: Vote) => (v.votes[id] === 'yes') === v.passed
  const points: Point[] = []

  const w = sided.filter(won).length
  points.push({ lead: `On the winning side ${w} of ${sided.length} times.`, rest: `That is how often the result matched ${name}’s vote.` })

  const pairs = others.map((o) => ({ id: o.id, ...sharedVotes(id, o.id, votes) })).filter((p) => p.shared >= 10)
  const rate = (p: { same: number; shared: number }) => p.same / p.shared
  const at = (r: number) => pairs.filter((p) => rate(p) === r)
  const say = (ps: typeof pairs) => list(ps.map((p) => `${called(p.id)} (${p.same} of ${p.shared})`))
  points.push({ lead: `Votes most like ${say(at(Math.max(...pairs.map(rate))))}.`, rest: `Votes least like ${say(at(Math.min(...pairs.map(rate))))}.` })

  const topics = Object.keys(ABOUT).map((t) => { const of = sided.filter((v) => v.topic === t); return { t, of: of.length, won: of.filter(won).length } }).filter((x) => x.of >= 4)
  const share = (x: { won: number; of: number }) => x.won / x.of
  const top = Math.max(...topics.map(share)), low = Math.min(...topics.map(share))
  const told = (r: number) => list(topics.filter((x) => share(x) === r).map((x) => `${ABOUT[x.t]} (${x.won} of ${x.of})`))
  const differ = topics.length > 1 && top !== low
  if (differ) {
    points.push({ lead: `Wins most on ${told(top)}.`, rest: `Wins least on ${told(low)}.` })
  }

  const close = sided.filter((v) => v.tally.yes === (v.passed ? 6 : 5))
  if (close.length) points.push({ lead: `When one vote decided it, won ${close.filter(won).length} of ${close.length}.`, rest: 'It takes six yes votes to pass. These got exactly six, or stopped at five.' })

  const alone = sided.filter((v) => !others.some((o) => seatVote(v, o.id) === v.votes[id]))
  points.push(alone.length
    ? { lead: `Stood alone ${times(alone.length)}.`, rest: 'No one else voted the same way on:', votes: alone }
    : { lead: 'Never stood alone.', rest: `Someone else always voted the same way as ${name}.` })

  const stands = BIG[me.city].map(([v, title, about]) => { const vote = votes.find((x) => x.id === v)!; const p = vote.votes[id]; return { word: p === 'yes' ? 'Yes' : p === 'no' ? 'No' : describe(p), link: p === 'recused' ? 'from' : p === 'on leave' || p === 'absent' ? 'for' : 'on', title, about, why: vote.said.find((s) => s.who === id)?.text ?? null, vote } })
  const most = say(at(Math.max(...pairs.map(rate)))), least = say(at(Math.min(...pairs.map(rate))))
  const first = (s: string) => s[0].toUpperCase() + s.slice(1)
  const facts = { won: `${w} of ${sided.length}`, close: close.length ? `${close.filter(won).length} of ${close.length}` : null, alone, most, least, best: differ ? first(told(top)) : null, worst: differ ? first(told(low)) : null }
  return { points, stands, facts }
}
