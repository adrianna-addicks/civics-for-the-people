import { beforeJoining, byCity, byOne, called, data, describe, membersOf, seatVote, sharedVotes, tiesOnly, type City, type Vote } from './council'

/** Five votes picked by this site for each council: big money, taxes, or subjects that reach many residents. Everyone on a council gets the same five. */
export const BIG: Record<City, [id: string, name: string, about: string][]> = {
  'San Antonio': [
    ['sa-2026-08-17-ballot', 'Arena money on the ballot', 'putting the city’s arena money on the ballot'],
    ['sa-2026-09-17-budget', '2027 budget and tax increase', 'the 2027 budget and property tax increase'],
    ['sa-2026-09-17-police', '10 more police officers', 'adding 10 more police officers'],
    ['sa-2026-10-29-dc', 'Council approval for every data center', 'making every new data center get council approval'],
    ['sa-2026-12-17-abolish', 'Ask Congress to abolish ICE', 'asking Congress to abolish ICE'],
  ],
  Houston: [
    ['hou-2024-06-12-firebonds', 'Firefighter back pay bonds', 'borrowing $650 million for firefighters’ back pay'],
    ['hou-2025-07-16-sidewalks', 'All-day sidewalk ban', 'banning sitting or lying on some sidewalks all day'],
    ['hou-2025-08-13-stormhousing', 'Storm money for housing', 'putting more storm recovery money into housing'],
    ['hou-2026-04-08-ice', 'Limits on police and ICE (changed two weeks later)', 'limiting how long police hold people for ICE, which council changed two weeks later'],
    ['hou-2026-06-10-budget', '2027 budget and trash fee', 'the 2027 budget and trash fee'],
  ],
  'El Paso': [
    ['ep-2025-08-19-casitas', 'Backyard casitas', 'dropping new rules for backyard casitas'],
    ['ep-2025-12-01-gas', 'Texas Gas rate settlement', 'settling the gas rate case'],
    ['ep-2026-04-28-flock', 'License plate camera grants', 'applying for license plate camera grants'],
    ['ep-2026-06-09-meta', 'Meta data center deal', 'trying to end the Meta data center deal'],
    ['ep-2026-08-18-budget27', '2027 budget', 'the 2027 budget'],
  ],
  'Corpus Christi': [
    ['cc-2025-10-21-evangeline', '$169.5 million groundwater purchase', 'buying groundwater rights for $169.5 million'],
    ['cc-2026-08-07-suspend', 'Mayor’s 30-day suspension', 'suspending Mayor Guajardo for 30 days'],
    ['cc-2026-08-11-fairwater', 'Fair Water Amendment on the ballot', 'putting the Fair Water Amendment on the ballot'],
    ['cc-2026-09-01-desal78', '$78.6 million desalination contract', 'signing a $78.6 million desalination contract'],
    ['cc-2026-09-08-taxrate27', '2027 property tax rate', 'the 2027 property tax rate'],
  ],
  Laredo: [
    ['lar-2025-02-11-bond', '$417 million bond package', 'putting a $417 million bond package on the ballot'],
    ['lar-2025-10-27-mural', '“Defund the Wall” mural', 'following the state’s order to remove a street mural'],
    ['lar-2026-02-02-bar2', 'Alcohol at cigar lounges', 'letting cigar lounges serve alcohol'],
    ['lar-2026-06-15-toll2', 'Higher bridge tolls', 'raising bridge tolls'],
    ['lar-2026-10-05-legacy', 'New water supply project', 'opening the new water supply project to more landowners'],
  ],
  Dallas: [
    ['dal-2025-10-08-28', 'Staff contract limits', 'letting staff approve bigger contracts'],
    ['dal-2026-02-25-gmp', 'Convention center, $696 million', 'the $696 million convention center contract'],
    ['dal-2026-06-17-1', 'City Hall site search', 'paying to study new sites for City Hall'],
    ['dal-2026-08-12-5', 'Model Cities grant', 'applying for the Justice Department policing grant'],
    ['dal-2026-09-16-4', '2027 budget', 'the 2027 budget'],
  ],
  'Fort Worth': [
    ['fw-2024-12-10-mercy', 'Mercy Culture shelter', 'allowing a shelter at Mercy Culture Church'],
    ['fw-2025-08-05-dei', 'Suspending diversity programs', 'suspending the city’s diversity programs'],
    ['fw-2025-09-30-meetings26', '2026 meeting schedule', 'holding fewer public comment meetings'],
    ['fw-2026-08-25-blackmountain', 'Black Mountain data center', 'the new plan for the Black Mountain data center'],
    ['fw-2026-09-15-taxrate27', '2027 tax rate', 'raising the property tax rate'],
  ],
  McAllen: [
    ['mc-2024-09-09-buddyowens', 'Business zoning on Buddy Owens', 'allowing business and homes on Buddy Owens Boulevard'],
    ['mc-2024-09-23-shelter', 'Animal shelter architects', 'hiring architects for a new animal shelter'],
    ['mc-2025-02-10-taxcredits', 'Affordable housing support', 'backing three affordable housing projects'],
    ['mc-2026-02-23-downtown', 'Downtown rezoning', 'rezoning downtown under the new city code'],
    ['mc-2026-07-13-savannah', 'Bar near a school', 'allowing a bar near a school on Savannah Avenue'],
  ],
  Brownsville: [
    ['bv-2024-08-20-busfare', 'Higher bus fares', 'raising city bus fares'],
    ['bv-2024-08-20-campaign', 'Campaign money limits', 'limiting campaign money in city races'],
    ['bv-2026-01-20-speech2', 'Public comment rules', 'the new rules for speaking at city meetings'],
    ['bv-2026-04-07-neale3', 'Neale House agreement', 'the deal to restore and run the Neale House'],
    ['bv-2026-11-17-carlton', 'Duplexes on Carlton Drive', 'allowing duplexes on Carlton Drive'],
  ],
  Midland: [
    ['mi-2025-08-26-misd', 'Roads and drainage at new high schools', 'helping pay for roads and drainage at two new high schools'],
    ['mi-2026-01-27-drainage', 'Higher drainage fees', 'raising drainage fees'],
    ['mi-2025-04-22-cinergy', 'Cinergy incentive deal', 'an incentive deal for a Cinergy entertainment center'],
    ['mi-2025-08-12-mdc', 'Development corporation budget', 'the development corporation’s 2025-26 budget'],
    ['mi-2026-10-13-drilling', 'Twelve more oil and gas wells', 'twelve more oil and gas wells near Loop 250'],
  ],
  Lubbock: [
    ['lub-2026-09-08-taxrate27', '2026–27 property tax rate', 'the 2026–27 property tax rate'],
    ['lub-2025-09-09-budget26', '2025–26 budget', 'the 2025–26 budget'],
    ['lub-2026-09-22-pausestart', 'Starting a pause on data centers', 'starting a 90-day pause on big data centers'],
    ['lub-2025-08-18-impactfees', 'Road impact fees', 'dropping road impact fees to zero'],
    ['lub-2026-09-08-deliveryrates', 'Electric delivery rates', 'new delivery rates for the city’s power lines'],
  ],
  Odessa: [
    ['od-2025-09-23-tax', '2025-26 property tax rate', 'the 2025-26 property tax rate'],
    ['od-2026-10-13-rates', 'Higher water, sewer and trash rates', 'raising water, sewer and trash rates'],
    ['od-2025-06-24-triplex', 'Triplex homes at Clements and Dixie', 'allowing triplex homes at Clements and Dixie'],
    ['od-2025-04-08-minerals', 'Lease city oil and gas', 'seeking offers to drill for city-owned oil and gas'],
    ['od-2026-02-24-workforce', 'Workforce housing on Pearl Street', 'allowing workforce housing on East Pearl Street'],
  ],
  Austin: [
    ['au-2026-07-23-dogshead', 'Dog’s Head tax zone', 'a special tax zone for the Dog’s Head development'],
    ['au-2026-08-04-bond', 'Parks and libraries bond', 'getting a parks and libraries bond ready for the ballot'],
    ['au-2026-08-12-911', 'Move 911 calls out of police', 'moving 911 calls out of the police department'],
    ['au-2026-08-12-reserves', 'Use savings for library contracts', 'using city savings to avoid a cut to library contracts'],
    ['au-2026-08-12-budget', '2026-27 budget', 'the 2026-27 budget'],
  ],
}

const ABOUT: Record<string, string> = { Desalination: 'desalination', 'Mayor’s removal hearing': 'the mayor’s removal hearing', 'Bridges and border': 'bridges and the border', 'Water supply': 'the water supply', Arena: 'the arena', 'City Hall': 'the City Hall building', 'Convention center': 'the convention center', 'Deck plaza': 'the I-10 deck plaza', 'Gas and electric': 'gas and electric cases', Budget: 'the budget', 'Council rules': 'council rules', 'Data centers': 'data centers', Housing: 'housing', Immigration: 'immigration', Development: 'development', '911 dispatch': '911 dispatch', 'Land use': 'land use', 'Oil and gas': 'oil and gas', 'Business deals': 'business deals', 'Streets and fees': 'streets and fees', Streets: 'streets', 'Public safety': 'public safety', 'Lawsuits and payouts': 'lawsuits and payouts', 'City contracts': 'city contracts', 'I-35 caps': 'the I-35 caps', 'Short-term rentals': 'short-term rentals', 'Parks and animals': 'parks and animals', 'Health and services': 'health and services', 'Water rates': 'water rates', Homelessness: 'homelessness', 'Board seats': 'board seats', 'Business rules': 'business rules' }
const list = (n: string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`)
const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`)

export interface Point { lead: string; rest: string; votes?: Vote[] }
export interface Facts { won: string; close: string | null; alone: Vote[]; most: string; least: string; best: string | null; worst: string | null }
export interface Stand { title: string; word: string; link: string; about: string; why: string | null; vote: Vote }

/** Plain sentences worked out from the roll calls. Every member gets the same questions, asked the same way. */
export function takeaways(id: string): { points: Point[]; stands: Stand[]; facts: Facts; joined: boolean } {
  const me = data.officials.find((o) => o.id === id)!, name = called(id)
  const votes = byCity(me.city), others = membersOf(me.city).filter((o) => o.id !== id)
  const sided = votes.filter((v) => v.votes[id] === 'yes' || v.votes[id] === 'no')
  const won = (v: Vote) => (v.votes[id] === 'yes') === v.passed
  const points: Point[] = []

  const w = sided.filter(won).length
  points.push({ lead: `It went ${name}’s way ${w} of ${sided.length} times.`, rest: tiesOnly(me) ? 'The mayor votes only to break a tie, so it always goes the mayor’s way.' : 'They said yes and it passed, or they said no and it failed.' })

  const pairs = others.map((o) => ({ id: o.id, ...sharedVotes(id, o.id, votes) })).filter((p) => p.shared >= 10)
  const rate = (p: { same: number; shared: number }) => p.same / p.shared
  const at = (r: number) => pairs.filter((p) => rate(p) === r)
  const say = (ps: typeof pairs) => list(ps.map((p) => `${called(p.id)} (${p.same} of ${p.shared})`))
  if (pairs.length) points.push({ lead: Math.max(...pairs.map(rate)) < 0.5 ? `No close match. The nearest is ${say(at(Math.max(...pairs.map(rate))))}.` : `Votes most like ${say(at(Math.max(...pairs.map(rate))))}.`, rest: `Votes least like ${say(at(Math.min(...pairs.map(rate))))}.` })

  const topics = Object.keys(ABOUT).map((t) => { const of = sided.filter((v) => v.topic === t); return { t, of: of.length, won: of.filter(won).length } }).filter((x) => x.of >= 4)
  const share = (x: { won: number; of: number }) => x.won / x.of
  const top = Math.max(...topics.map(share)), low = Math.min(...topics.map(share))
  const told = (r: number) => list(topics.filter((x) => share(x) === r).map((x) => `${ABOUT[x.t]} (${x.won} of ${x.of})`))
  const differ = topics.length > 1 && top !== low
  if (differ) {
    points.push({ lead: `Went their way most on ${told(top)}.`, rest: `Least on ${told(low)}.` })
  }

  const close = sided.filter((v) => byOne(v))
  if (close.length && !tiesOnly(me)) points.push({ lead: `When it came down to one vote, it went their way ${close.filter(won).length} of ${close.length} times.`, rest: me.city === 'San Antonio' || me.city === 'Austin' ? 'It takes six yes votes to pass. These got exactly six, or stopped at five.' : 'One vote the other way would have changed the result.' })

  const alone = sided.filter((v) => !others.some((o) => seatVote(v, o.id) === v.votes[id]))
  points.push(alone.length
    ? { lead: `The only one to vote that way ${times(alone.length)}.`, rest: 'No one else voted the same way on:', votes: alone }
    : { lead: 'Never the only one to vote a certain way.', rest: `Someone else always voted the same way as ${name}.` })

  // Someone who joined after most of the five gets their own newest votes instead of a list of blanks.
  const missed = BIG[me.city].filter(([v]) => beforeJoining(votes.find((x) => x.id === v)!, id)).length
  const own = sided.slice(0, 5)
  const joined = missed >= 3 && own.length > 0
  const stands = (joined ? own.map((v): [string, string, string] => [v.id, v.title, `“${v.title}”`]) : BIG[me.city]).map(([v, title, about]) => { const vote = votes.find((x) => x.id === v)!; const p = vote.votes[id]; return { word: p === 'yes' ? 'Yes' : p === 'no' ? 'No' : describe(p), link: p === 'recused' ? 'from' : p === 'on leave' || p === 'absent' || p === 'before' || p === 'unrecorded' || p === 'no tie' ? 'for' : 'on', title, about, why: vote.said.find((s) => s.who === id)?.text ?? null, vote } })
  const few = 'Too few votes so far to compare'
  const most = !pairs.length ? few : Math.max(...pairs.map(rate)) < 0.5 ? `No close match. The nearest is ${say(at(Math.max(...pairs.map(rate))))}` : say(at(Math.max(...pairs.map(rate)))), least = pairs.length ? say(at(Math.min(...pairs.map(rate)))) : few
  const first = (s: string) => s[0].toUpperCase() + s.slice(1)
  const facts = { won: `${w} of ${sided.length}`, close: close.length ? `${close.filter(won).length} of ${close.length}` : null, alone, most, least, best: differ ? first(told(top)) : null, worst: differ ? first(told(low)) : null }
  return { points, stands, facts, joined }
}
