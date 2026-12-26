import type { City, Source } from './council'

/** How one decision bears on another. This is a reading of the text and results, never of anyone's motive. */
export type Kind = 'supports' | 'contradicts' | 'negates'
export const KIND: Record<Kind, { label: string; means: string }> = {
  supports: { label: 'Supports', means: 'One decision carries the other forward.' },
  contradicts: { label: 'Contradicts', means: 'The two decisions pull in different directions. Both can still stand.' },
  negates: { label: 'Negates', means: 'One decision shuts the other out. Only one can stand.' },
}

/** Reads left to right: `a` supports, contradicts or negates `b`. Both are vote ids. `b` is null when the other side was never its own vote on file, and `other` says what it was. */
export interface Pair { city: City; kind: Kind; a: string; b: string | null; other?: string; why: string }

export const PAIRS: Pair[] = [
  { city: 'San Antonio', kind: 'supports', a: 'sa-2025-08-21-termsheet', b: 'sa-2026-09-10-land', why: 'In 2025, council approved an outline for a downtown arena. In 2026, it approved $60 million for the land to put it on.' },
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-12-17-abolish', b: 'sa-2026-12-17-fourth', why: 'One asks Congress to abolish ICE. The other sets policy on city officers’ contact with immigration agents, which council can control.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-09-10-land', b: 'sa-2026-09-10-amend', why: 'The land deal stretches the Midtown tax zone from 2041 to 2060. A change passed the same day lets the zone end sooner.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-09-17-police', b: 'sa-2026-09-17-budget', why: 'Council turned down 10 more patrol officers, then adopted a budget that adds 49 officers. Those 49 were already in the plan: 27 are for the airport and 22 replace vacant park police jobs.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2026-09-17-budget', b: 'sa-2026-09-17-delay', why: 'Waiting a week would have let staff study a 1.6% cut in place of the tax increase. Council said no and adopted the increase that day.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2026-10-29-dc', b: 'sa-2026-10-29-dc-whyte', why: 'One plan would have let some data centers build without a council vote. The plan that passed requires a council vote for every one.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2025-08-21-termsheet', b: 'sa-2025-08-21-pause', why: 'Mayor Jones asked council to wait for an independent economic study. Council said no and approved the arena outline the same day.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-05-28-policy', b: 'au-2026-08-04-bond', why: 'Council dropped a limit on debt payments in May. In August it told staff to prepare a parks and libraries bond.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-05-07-homes', b: 'au-2026-07-23-fourunit', why: 'First council started rules for two and three homes on more lots. Then it started building rules for up to four attached homes.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-08-12-911', b: 'au-2026-08-12-911fund', why: 'Council created an office to take over 911 call taking, then made $1.17 million in cuts elsewhere, partly from police, to pay for it.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-07-23-dogshead', b: 'au-2026-07-23-dogsplan', why: 'One vote created the special tax zone. The other approved the first plan for spending its money.' },
  { city: 'Austin', kind: 'contradicts', a: 'au-2026-05-21-density', b: 'au-2026-05-21-height', why: 'Council agreed to let builders go taller in exchange for affordable housing, but an amendment on added height fell short the same day.' },
  { city: 'Austin', kind: 'negates', a: 'au-2026-08-12-reserves', b: null, other: 'A $326,321 cut to library contracts, proposed by Duchen', why: 'Siegel’s amendment replaced the cut with money from reserves, so the cut did not happen.' },
]

export type Status = 'Done' | 'Under way' | 'Delayed' | 'Not finished' | 'Against advice' | 'Not on file'
export interface After { city: City; vote: string; status: Status; text: string; sources: Source[] }
const s = (label: string, url: string): Source => ({ label, url })

/** What the city did after the vote, as far as the record shows. */
export const AFTER: After[] = [
  { city: 'San Antonio', vote: 'sa-2025-08-21-termsheet', status: 'Not finished', text: 'The outline was not binding. The final contracts still need a council vote.', sources: [s('KSAT, Nov. 20, 2026', 'https://www.ksat.com/news/local/2026/11/20/four-things-to-know-about-next-steps-for-downtown-spurs-arena/')] },
  { city: 'San Antonio', vote: 'sa-2026-09-10-land', status: 'Under way', text: 'The University of Texas regents authorized the sale in November 2026. The city expects to close in early 2027.', sources: [s('KSAT, Nov. 20, 2026', 'https://www.ksat.com/news/local/2026/11/20/four-things-to-know-about-next-steps-for-downtown-spurs-arena/')] },
  { city: 'San Antonio', vote: 'sa-2026-10-29-dc', status: 'Not on file', text: 'The rules passed. No data center decided under them has been found yet.', sources: [s('Texas Public Radio', 'https://www.tpr.org/government-politics/2026-10-29/san-antonio-leaders-will-now-have-to-ok-every-new-data-center')] },
  { city: 'San Antonio', vote: 'sa-2026-12-17-fourth', status: 'Not on file', text: 'Passed on December 17, 2026. No new police report under it has been found yet.', sources: [s('KSAT, Dec. 17, 2026', 'https://www.ksat.com/news/local/2026/12/17/san-antonio-council-calls-to-abolish-ice-get-more-info-on-sapd-interactions-with-ice/')] },
  { city: 'Austin', vote: 'au-2026-08-04-bond', status: 'Done', text: 'Voters approved $295 million in November 2026, in unofficial results. City financial staff had suggested waiting until 2028, after it came out that about 90% of recent bond money was still unspent.', sources: [CB(), s('Austin Current, Nov. 3, 2026', 'https://austincurrent.org/2026/11/03/austin-election-bond-package-property-taxes/')] },
  { city: 'Austin', vote: 'au-2026-08-12-911', status: 'Against advice', text: 'The city’s consultant recommended keeping 911 call taking inside the police department, first in July findings and again in its final report a month after the vote. Supporters on council say the report did not cover everything it was asked to.', sources: [s('City of Austin memo, Sept. 15, 2026', 'https://services.austintexas.gov/edims/document.cfm?id=481179'), s('Fox 7 Austin', 'https://www.fox7austin.com/news/consultant-report-recommends-keeping-911-call-taking-within-apd'), s('Austin Politics', 'https://www.austinpolitics.net/where-goes-the/')] },
  { city: 'Austin', vote: 'au-2025-10-09-building', status: 'Delayed', text: 'Bought for a homeless services center that was to open in spring 2026. Opening is now set for August 2027, and renovations added $2 million.', sources: [s('Community Impact, Nov. 2026', 'https://communityimpact.com/east-austin/government/austin-homeless-navigation-center-costs-rise-by-2m-to-fund-renovations/'), s('Austin Chronicle', 'https://www.austinchronicle.com/news/south-austinites-worry-about-planned-homeless-navigation-center/')] },
  { city: 'Austin', vote: 'au-2026-07-23-fourunit', status: 'Under way', text: 'The city held an information session on proposed rules for three and four homes in November 2026. A final vote is not on file.', sources: [s('AIA Austin, Nov. 2026', 'https://aiaaustin.org/advocacy-update-november-2026/')] },
]
function CB() { return s('City of Austin, Nov. 4, 2026', 'https://www.austintexas.gov/communications/news/austin-voters-approve-295-million-bond-package') }

export interface Across { subject: string; same: boolean; sa: { vote: string; text: string }; au: { vote: string; text: string }; note: string }

/** The same kind of question, answered by both councils. */
export const ACROSS: Across[] = [
  { subject: 'Raise property taxes?', same: true, sa: { vote: 'sa-2026-09-17-budget', text: 'Yes, by 3.9%.' }, au: { vote: 'au-2026-08-12-taxrate', text: 'Yes, by 3.5% in news coverage.' }, note: 'Both mayors, Mayor Jones and Mayor Watson, voted no. Austin’s minutes appear to give a different percentage, so the two increases should not be compared to the decimal.' },
  { subject: 'Use future tax growth to pay for development?', same: true, sa: { vote: 'sa-2026-09-10-land', text: 'Yes. Kept an existing zone going to 2060 to buy arena land.' }, au: { vote: 'au-2026-07-23-dogshead', text: 'Yes. Created a new zone for Dog’s Head.' }, note: 'Both rely on a tax zone, where growth in tax revenue inside a boundary pays for projects there.' },
  { subject: 'Send big spending to the voters?', same: false, sa: { vote: 'sa-2026-08-17-ballot', text: 'No, by one vote. The arena money did not go on the city ballot.' }, au: { vote: 'au-2026-08-04-bond', text: 'Yes. Parks and libraries went on the November ballot.' }, note: 'The two are not the same kind of money. State law did not require San Antonio to hold a vote on the arena.' },
]

export const pairsFor = (id: string) => PAIRS.filter((p) => p.a === id || p.b === id)
