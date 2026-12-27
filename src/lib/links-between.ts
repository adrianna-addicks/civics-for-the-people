import type { City, Source } from './council'

/** How one decision bears on another. This is a reading of the text and results, never of anyone's motive. */
export type Kind = 'supports' | 'contradicts' | 'negates'
export const KIND: Record<Kind, { label: string; means: string; example: string }> = {
  supports: { label: 'Backs up', means: 'Both votes point the same way.', example: 'Austin created an office to take over 911 calls, then voted to pay for it.' },
  contradicts: { label: 'Clashes with', means: 'The votes point different ways, but both still count.', example: 'San Antonio stretched a tax zone to 2060, and voted the same day to let it end early.' },
  negates: { label: 'Cancels out', means: 'Passing one ended the other idea.', example: 'San Antonio passed its 2027 budget, which ended a push to wait another week.' },
}

/** Reads left to right as a sentence: `a` backs up, clashes with or cancels out `b`. Both are vote ids. `b` is null when the other side was never its own vote on file. `says` puts each side in plain words. */
export interface Pair { city: City; kind: Kind; a: string; b: string | null; says: [string, string]; why: string }

export const PAIRS: Pair[] = [
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-09-10-land', b: 'sa-2025-08-21-termsheet', says: ['$60 million for arena land', 'The 2025 outline for an arena deal'], why: 'Council agreed to the outline first. A year later it approved money for the site.' },
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-12-17-fourth', b: 'sa-2026-12-17-abolish', says: ['Setting policy on police and immigration agents', 'Asking Congress to abolish ICE'], why: 'One is a message to Congress. The other sets policy for the city’s own police.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-09-10-land', b: 'sa-2026-09-10-amend', says: ['Running a tax zone to 2060', 'Letting that zone end early'], why: 'The arena land deal stretched the Midtown tax zone from 2041 to 2060. A change passed the same day lets it end sooner.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-09-17-police', b: 'sa-2026-09-17-budget', says: ['Saying no to 10 more officers', 'Passing a budget with 49 new officers'], why: 'The 49 were already planned: 27 for the airport, and 22 shifted from park police. The 10 would have been extra.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2026-09-17-budget', b: 'sa-2026-09-17-delay', says: ['Passing the budget and tax increase', 'Waiting a week to look for cuts'], why: 'The delay would have bought a week to look for a 1.6% cut instead of a tax increase. Council passed the increase that day.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2026-10-29-dc', b: 'sa-2026-10-29-dc-whyte', says: ['A council vote on every data center', 'Letting some build without one'], why: 'Council had both plans in front of it the same day. The looser one failed by one vote.' },
  { city: 'San Antonio', kind: 'negates', a: 'sa-2025-08-21-termsheet', b: 'sa-2025-08-21-pause', says: ['Approving the arena outline', 'Waiting for an independent study'], why: 'Mayor Jones wanted an independent economic study first. Council approved the arena outline the same day.' },
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-11-05-trinames', b: 'sa-2026-10-21-tri', says: ['Naming three people to lead the bond committees', 'Giving council the final say on who leads them'], why: 'In October, council took over the choice from the mayor. In November, it used that power.' },
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-05-07-arenamanager', b: 'sa-2025-08-21-termsheet', says: ['Hiring a manager for the arena district', 'The 2025 outline for an arena deal'], why: 'The outline described the project. The contract pays someone to manage its first phase.' },
  { city: 'San Antonio', kind: 'supports', a: 'sa-2026-12-17-vouchers', b: 'sa-2026-05-07-vouchers', says: ['Not covering every landlord, in December', 'Not covering every landlord, in May'], why: 'The rule on veterans’ housing vouchers still covers only owners of five or more properties. The yes votes went from four to five.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-10-21-tri', b: 'sa-2026-06-11-bondplan', says: ['Making council approve the bond leaders', 'Turning down a wider version in June'], why: 'The June plan covered every bond committee pick and lost by one vote. The October plan covered only the three leaders.' },
  { city: 'San Antonio', kind: 'contradicts', a: 'sa-2026-06-11-bondplan', b: 'sa-2026-06-11-bondall', says: ['Voting down the bond committee plan', 'Making that plan bigger the same day'], why: 'The change passed 6–5, then the plan failed 5–6. Galvan voted yes on the change and no on the plan.' },
  { city: 'Austin', kind: 'negates', a: 'au-2026-01-22-cap', b: null, says: ['Letting council offices keep unspent money', 'A $50,000 cap on it'], why: 'Laine proposed the cap. Velásquez’s change took it out before the final vote.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-08-04-bond', b: 'au-2026-05-28-policy', says: ['Getting a parks and libraries bond ready', 'Dropping a limit on debt payments'], why: 'In May, council dropped a limit on debt payments. In August, it got a parks and libraries bond ready for the ballot.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-07-23-fourunit', b: 'au-2026-05-07-homes', says: ['Starting rules for four attached homes', 'Starting rules for two and three homes on a lot'], why: 'Two and three homes on a lot in May. Up to four attached homes in July. Both votes only started the rule writing.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-08-12-911fund', b: 'au-2026-08-12-911', says: ['Finding $1.17 million for a new 911 office', 'Creating that office'], why: 'The office is meant to take 911 calls out of the police department. The money came from cuts elsewhere, partly from police.' },
  { city: 'Austin', kind: 'supports', a: 'au-2026-07-23-dogsplan', b: 'au-2026-07-23-dogshead', says: ['A first plan for the tax zone’s money', 'Creating the Dog’s Head tax zone'], why: 'In a tax zone, growth in tax revenue pays for projects inside its borders.' },
  { city: 'Austin', kind: 'contradicts', a: 'au-2026-05-21-density', b: 'au-2026-05-21-height', says: ['Letting builders go taller', 'Saying no to even more height'], why: 'Builders can go taller in exchange for affordable housing. A push for more height got five votes, and that was not enough.' },
  { city: 'Austin', kind: 'negates', a: 'au-2026-08-12-reserves', b: null, says: ['Paying for library contracts from reserves', 'A $326,321 cut to those contracts'], why: 'Duchen proposed the cut. Siegel’s amendment used reserves instead.' },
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

/** `same` is null when the two answers cannot fairly be called the same or opposite. A side without a `vote` was unanimous, so it links to the city record instead. */
export interface AcrossSide { vote?: string; record?: Source; text: string }
export interface Across { subject: string; same: boolean | null; sa: AcrossSide; au: AcrossSide; note: string }

/** The same kind of question, answered by both councils. */
export const ACROSS: Across[] = [
  { subject: 'Raise property taxes?', same: true, sa: { vote: 'sa-2026-09-17-budget', text: 'Yes, by 3.9%.' }, au: { vote: 'au-2026-08-12-taxrate', text: 'Yes, by 3.5% in news coverage.' }, note: 'Both mayors, Mayor Jones and Mayor Watson, voted no. Austin’s minutes appear to give a different percentage, so the two increases should not be compared to the decimal.' },
  { subject: 'Use future tax growth to pay for development?', same: true, sa: { vote: 'sa-2026-09-10-land', text: 'Yes. Kept an existing zone going to 2060 to buy arena land.' }, au: { vote: 'au-2026-07-23-dogshead', text: 'Yes. Created a new zone for Dog’s Head.' }, note: 'Both rely on a tax zone, where growth in tax revenue inside a boundary pays for projects there.' },
  { subject: 'Send big spending to the voters?', same: false, sa: { vote: 'sa-2026-08-17-ballot', text: 'No, by one vote. The arena money did not go on the city ballot.' }, au: { vote: 'au-2026-08-04-bond', text: 'Yes. Parks and libraries went on the November ballot.' }, note: 'The two are not the same kind of money. State law did not require San Antonio to hold a vote on the arena.' },
  { subject: 'Do more to protect renters?', same: null, sa: { vote: 'sa-2026-12-17-vouchers', text: 'Partly. A rule for veterans with housing vouchers passed 11–0 in May. Covering every landlord failed twice.' }, au: { record: s('City of Austin, Aug. 27, 2026: passed 9–0', 'https://services.austintexas.gov/council_meetings/action_notes.cfm?mid=1501'), text: 'Yes. Council moved money to eviction and displacement prevention, and told staff to review how well those programs work.' }, note: 'No 2026 Austin vote on renter protections where members disagreed has been found yet. The two cities voted on different things, so this is not a head-to-head.' },
]

/** How an item gets in front of each council when the mayor has not put it there. */
export const AGENDA: { city: City; who: string; text: string; count: string; votes: string[]; sources: Source[] }[] = [
  { city: 'San Antonio', who: 'Three members', text: 'Three council members can sign a memo that forces a special meeting or puts an item on the agenda. A regular policy request takes five signatures.', count: 'Used 18 times in 18 months under Mayor Jones. Used once in Mayor Nirenberg’s last two-year term.', votes: ['sa-2026-06-11-bondplan', 'sa-2026-10-21-tri'], sources: [s('San Antonio Express-News, Dec. 26, 2026 (subscription)', 'https://www.expressnews.com/politics/article/san-antonio-city-council-three-signature-memo-22575260.php')] },
  { city: 'Austin', who: 'Four members, or two for a special meeting', text: 'Four council members can put an item on the agenda, under a 2024 ordinance. The mayor or any two members can ask for a special meeting, under the city charter.', count: 'No count of how often members use it has been found.', votes: [], sources: [s('Austin Ordinance 20240718-070', 'https://services.austintexas.gov/edims/document.cfm?id=432796'), s('Austin charter ordinance, Aug. 2026', 'https://services.austintexas.gov/edims/document.cfm?id=478217')] },
]

export const pairsFor = (id: string) => PAIRS.filter((p) => p.a === id || p.b === id)
