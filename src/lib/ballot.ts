import { CITIES, data, type City, type Source, type Vote } from './council'

const s = (label: string, url: string): Source => ({ label, url })

/** One question on the ballot and how many people voted for and against it. */
export interface Ask { name: string; yes: number; no: number; letter: string }
interface Tally { yes: number; no: number; abstain?: number }
/** One city election day. `cast` and `registered` are left out when no official count was found. */
export interface Election { id: string; on: string; also: string; cast?: number; registered?: number; count: string; sources: Source[] }
/** Council's vote and the public vote on the same subject. `vote` points to council.json, so that count lives in one place. */
export interface Question { id: string; city: City; election: string; title: string; about: string; petition?: boolean; vote?: string; council?: Tally; minutes?: Source; did: string; note?: string; asks: Ask[] }

const GOVERNOR = 'Governor was on the same ballot.'
export const ELECTIONS: Record<string, Election> = {
  'au-26': { id: 'au-26', on: '2026-11-03', also: GOVERNOR, cast: 400876, registered: 806867, count: 'Official count', sources: [s('Austin City Clerk, Nov. 2026 election', 'https://services.austintexas.gov/election/byrecord.cfm?eid=222')] },
  'au-25': { id: 'au-25', on: '2025-11-04', also: 'State constitution changes were on the same ballot.', cast: 172327, registered: 906629, count: 'Official count', sources: [s('Austin City Clerk, Nov. 2025 election', 'https://services.austintexas.gov/election/byrecord.cfm?eid=220')] },
  'sa-26': { id: 'sa-26', on: '2026-11-03', also: GOVERNOR, count: 'Official count', sources: [s('San Antonio city archive (search for 2026-11-17-0691)', 'https://webapp9.sanantonio.gov/ArchSearch_mod/')] },
  'hou-26': { id: 'hou-26', on: '2026-11-03', also: GOVERNOR, cast: 630239, count: 'Official count', sources: [s('Houston official results, Ordinance 2026-1018', 'https://houstontx.gov/legal/2026/2026-1018.pdf')] },
  'dal-26': { id: 'dal-26', on: '2026-11-03', also: GOVERNOR, count: 'Dallas County’s final count, marked unofficial. It leaves out the parts of the city in Collin and Denton counties.', sources: [s('Dallas County final results, Nov. 10, 2026, page 26', 'https://www.dallascountyvotes.org/wp-content/uploads/2026/11/Unofficial-Final.pdf')] },
  'fw-26': { id: 'fw-26', on: '2026-05-02', also: 'District 10 also picked a council member.', count: 'Official count, all four counties', sources: [s('Fort Worth election history', 'https://www.fortworthtexas.gov/departments/citysecretary/elections/election-history')] },
  'ep-24': { id: 'ep-24', on: '2024-11-05', also: 'President and mayor were on the same ballot.', count: 'Official count', sources: [s('El Paso council minutes, Nov. 13, 2024', 'https://elpasotexas.legistar.com/View.ashx?M=M&ID=1243763&GUID=AD930D97-F8A3-4561-AC19-4FB1E1E43A3E')] },
  'cc-26': { id: 'cc-26', on: '2026-11-03', also: 'Governor and mayor were on the same ballot.', cast: 89688, registered: 198756, count: 'Official count', sources: [s('Corpus Christi official results, Nov. 17, 2026 (item 2)', 'https://corpuschristi.legistar.com/MeetingDetail.aspx?ID=1438303&GUID=4E547202-50D0-4298-BED3-9A56F486B175')] },
  'lar-26': { id: 'lar-26', on: '2026-11-03', also: 'Governor and mayor were on the same ballot.', cast: 57780, count: 'Webb County’s count, marked unofficial', sources: [s('Webb County precinct results, page 83', 'https://www.webbcountytx.gov/DocumentCenter/View/12290')] },
  'lar-25': { id: 'lar-25', on: '2025-05-03', also: 'The bond was the only thing on the ballot.', cast: 13222, count: 'Webb County’s official precinct report', sources: [s('Webb County results, May 3, 2025', 'https://www.webbcountytx.gov/DocumentCenter/View/2293/05-03-2025-City-Bond-Election-PDF')] },
  'mc-24': { id: 'mc-24', on: '2024-11-05', also: 'President was on the same ballot.', count: 'Official count', sources: [s('McAllen commission minutes, Nov. 18, 2024', 'https://mcallentx.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=15610,plainText=false)')] },
  'bv-26': { id: 'bv-26', on: '2026-11-03', also: GOVERNOR, cast: 44239, registered: 109386, count: 'Cameron County’s final count, marked unofficial', sources: [s('Cameron County results for Brownsville, Nov. 12, 2026', 'https://cameroncountytx.gov/elections/wp-content/uploads/2026/12/CBR_City_of_Brownsville_Summary.pdf')] },
  'od-26': { id: 'od-26', on: '2026-11-03', also: GOVERNOR, count: 'Ector County’s official count. It leaves out the part of the city in Midland County. The city’s minutes confirm which ones passed.', sources: [s('Ector County official results, Nov. 2026', 'https://www.ectorcountytx.gov/DocumentCenter/View/3697'), s('Odessa council minutes, Nov. 17, 2026 (find the date in the list)', 'https://docspublished.io/cityofodessa')] },
}

const BALLOT = 'to put it on the ballot', AUG6 = 'On August 6, council voted 11–0 to put all the charter questions on the ballot.'
const austinAug6 = s('Austin council minutes, Aug. 6, 2026', 'https://services.austintexas.gov/edims/document.cfm?id=480200')
const fwFeb = s('Fort Worth council minutes, Feb. 10, 2026', 'https://fortworthgov.legistar.com/View.ashx?M=M&ID=1354771&GUID=8210AB45-7BE9-4AAA-9019-4FF15EF638C0')
const odAug = s('Odessa council minutes, Aug. 11, 2026 (find the date in the list)', 'https://docspublished.io/cityofodessa')

export const QUESTIONS: Question[] = [
  { id: 'prek', city: 'San Antonio', election: 'sa-26', title: 'Keep the Pre-K 4 SA sales tax', about: 'Keeps the 1/8-cent sales tax that pays for Pre-K 4 SA for 20 more years.', vote: 'sa-2026-08-13-prek', did: BALLOT, asks: [{ letter: 'A', name: 'Pre-K 4 SA tax', yes: 290744, no: 109860 }] },

  { id: 'bond', city: 'Austin', election: 'au-26', title: 'Parks and libraries bond, $295 million', about: 'Lets the city borrow for parks, pools and libraries and pay it back with property taxes.', vote: 'au-2026-08-04-bond', did: 'to get a bond ready for the ballot', note: 'Two days later, council voted 11–0 to call the election.', asks: [{ letter: 'A', name: 'Parks, $260 million', yes: 222003, no: 142337 }, { letter: 'B', name: 'Libraries, $35 million', yes: 217143, no: 145491 }] },
  { id: 'taxrate', city: 'Austin', election: 'au-25', title: 'Raise the property tax rate', about: 'Would have raised the rate 5 cents per $100 of property value above the most the city can charge without an election.', council: { yes: 11, no: 0 }, minutes: s('Austin council minutes, Aug. 13, 2025', 'https://services.austintexas.gov/edims/document.cfm?id=463228'), did: 'for the higher tax rate', note: 'Council also voted 11–0 to call the election. After voters said no, it passed a smaller budget.', asks: [{ letter: 'Q', name: 'Raise the rate', yes: 62952, no: 109375 }] },
  { id: 'weekly', city: 'Austin', election: 'au-26', title: 'Drop the weekly meeting rule', about: 'The city charter says council has to meet at least once a week. This would have taken that out.', vote: 'au-2026-07-30-weekly', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'D', name: 'Drop the rule', yes: 124030, no: 218960 }] },
  { id: 'rules', city: 'Austin', election: 'au-26', title: 'Change how council sets its own rules', about: 'Council has to set its rules and order of business by passing an ordinance. This would have taken that out.', vote: 'au-2026-07-30-rules', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'E', name: 'Take it out', yes: 93613, no: 240289 }] },
  { id: 'attorney', city: 'Austin', election: 'au-26', title: 'Let council hire the city attorney', about: 'Has council hire and remove the city attorney.', vote: 'au-2026-07-30-attorney', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'H', name: 'Council hires', yes: 212373, no: 114259 }] },
  { id: 'petitions', city: 'Austin', election: 'au-26', title: 'Change when petitions go to voters', about: 'Holds elections on citizen petitions only in November of even-numbered years.', vote: 'au-2026-07-30-petitions', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'G', name: 'Even-year November', yes: 206892, no: 117071 }] },
  { id: 'campaign', city: 'Austin', election: 'au-26', title: 'Change campaign limit dates', about: 'Updates campaign money limits every January 1 instead of when the budget passes. It also spells out what counts as an election.', vote: 'au-2026-07-30-campaign', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'F', name: 'January 1', yes: 242379, no: 85507 }] },
  { id: 'cleanup', city: 'Austin', election: 'au-26', title: 'Fix outdated wording in the charter', about: 'Fixes typos and takes out wording that state law or a court has overruled.', vote: 'au-2026-07-30-cleanup', did: 'to send this change to voters', note: AUG6, asks: [{ letter: 'J', name: 'Fix the wording', yes: 238914, no: 91474 }] },
  { id: 'audit', city: 'Austin', election: 'au-26', title: 'Require regular outside reviews of city spending', about: 'Would have made the city hire an outside reviewer regularly, and before any election on a bigger tax increase.', petition: true, council: { yes: 11, no: 0 }, minutes: austinAug6, did: 'to put it on the ballot with the other charter questions', asks: [{ letter: 'I', name: 'Outside reviews', yes: 155750, no: 189750 }] },
  { id: 'icrc', city: 'Austin', election: 'au-26', title: 'Update the rules for drawing council districts', about: 'Changes how the independent commission that draws council districts fills seats and does its work.', council: { yes: 11, no: 0 }, minutes: austinAug6, did: 'to put it on the ballot with the other charter questions', asks: [{ letter: 'C', name: 'Update the rules', yes: 230917, no: 107753 }] },

  { id: 'freedom', city: 'Houston', election: 'hou-26', title: 'Marijuana arrests and no-knock warrants', about: 'Makes small marijuana cases the lowest priority for city police and bans no-knock search warrants.', petition: true, minutes: s('Houston council minutes, Aug. 12, 2026', 'https://www.houstontx.gov/citysec/agenda/2026/20260811.pdf'), did: BALLOT, asks: [{ letter: 'A', name: 'Change the charter', yes: 423244, no: 168961 }] },

  { id: 'safety', city: 'Dallas', election: 'dal-26', title: 'Public safety bond, $443 million', about: 'Would have let the city borrow for a police academy, a 911 center and other public safety buildings.', vote: 'dal-2026-08-12-73', did: BALLOT, asks: [{ letter: 'A', name: 'Borrow $443 million', yes: 150393, no: 193916 }] },

  { id: 'bond', city: 'Fort Worth', election: 'fw-26', title: 'Bond package, $845 million', about: 'Lets the city borrow for six kinds of projects. Voters decided each one on its own.', council: { yes: 11, no: 0 }, minutes: fwFeb, did: BALLOT, asks: [{ letter: 'A', name: 'Streets, $511.5 million', yes: 13834, no: 9340 }, { letter: 'B', name: 'Parks, $185.1 million', yes: 14107, no: 9060 }, { letter: 'C', name: 'Libraries, $14.6 million', yes: 14516, no: 8659 }, { letter: 'D', name: 'Affordable housing, $10 million', yes: 13321, no: 9835 }, { letter: 'E', name: 'Police, fire and 911, $63.9 million', yes: 14939, no: 8170 }, { letter: 'F', name: 'Animal shelters, $59.9 million', yes: 13667, no: 9458 }] },
  { id: 'pay', city: 'Fort Worth', election: 'fw-26', title: 'Raise council pay', about: 'Pays the mayor $60,000 a year and council members $50,000, starting October 1, 2026.', council: { yes: 11, no: 0 }, minutes: fwFeb, did: 'to put nine charter questions on the ballot', asks: [{ letter: 'G', name: 'Raise the pay', yes: 12736, no: 10298 }] },
  { id: 'charter', city: 'Fort Worth', election: 'fw-26', title: 'Eight other charter changes', about: 'Voters passed four and turned down four. The four they turned down would have ended a hearing, a yearly report and two rules that call for an ordinance.', council: { yes: 11, no: 0 }, minutes: fwFeb, did: 'to put nine charter questions on the ballot', asks: [{ letter: 'H', name: 'End hearings for department heads who are fired', yes: 10860, no: 11456 }, { letter: 'I', name: 'Remove repeated hearing rules', yes: 13177, no: 9265 }, { letter: 'J', name: 'Follow state law on budget hearings', yes: 12620, no: 9977 }, { letter: 'K', name: 'End yearly reports from utility companies', yes: 10196, no: 12497 }, { letter: 'L', name: 'Allow private use of city streets without an ordinance', yes: 11057, no: 11349 }, { letter: 'M', name: 'Create or close departments without an ordinance', yes: 9508, no: 12950 }, { letter: 'N', name: 'Follow state law on filling empty seats', yes: 15520, no: 6902 }, { letter: 'O', name: 'Spell out the paperwork needed to pay a bill', yes: 16924, no: 5202 }] },

  { id: 'arena', city: 'El Paso', election: 'ep-24', title: 'Cancel the Downtown arena bonds', about: 'Voters approved borrowing for an arena in 2012. A yes here took back the city’s right to borrow the last $128.5 million.', council: { yes: 5, no: 3 }, minutes: s('El Paso council minutes, Aug. 13, 2024', 'https://elpasotexas.legistar.com/View.ashx?M=M&ID=1217693&GUID=7CFF419C-3E44-48FB-B245-A72F9C5D6447'), did: BALLOT, note: 'Five of the eight people who voted that day have since left council. This site’s El Paso votes start in 2025, so this one isn’t on anyone’s page.', asks: [{ letter: 'A', name: 'Cancel the bonds', yes: 97610, no: 78157 }] },

  { id: 'crimetax', city: 'Corpus Christi', election: 'cc-26', title: 'Keep the crime control sales tax', about: 'Keeps a 1/8-cent sales tax for police for 10 more years.', vote: 'cc-2026-07-28-crimetax', did: 'to move it ahead', note: 'This was the first of two votes. Council called the election on August 11.', asks: [{ letter: 'A', name: 'Keep the tax', yes: 63449, no: 19558 }] },
  { id: 'fairwater', city: 'Corpus Christi', election: 'cc-26', title: 'Fair Water Amendment', about: 'Ends a program that let large industrial water users pay to skip drought charges.', petition: true, vote: 'cc-2026-08-11-fairwater', did: BALLOT, asks: [{ letter: 'B', name: 'End the program', yes: 57140, no: 26305 }] },

  { id: 'pediatric', city: 'Laredo', election: 'lar-26', title: 'Support more hospital care for children', about: 'Asked if the city should back more hospital care for children. It was advisory, so it didn’t build or pay for anything.', vote: 'lar-2026-08-17-pediatric', did: BALLOT, asks: [{ letter: '1', name: 'Support it', yes: 48378, no: 4711 }] },
  { id: 'bond', city: 'Laredo', election: 'lar-25', title: 'Bond package, $417 million', about: 'Would have let the city borrow for four kinds of projects and pay it back with property taxes.', vote: 'lar-2025-02-11-bond', did: BALLOT, asks: [{ letter: 'A', name: 'Police and fire, $271 million', yes: 2085, no: 11096 }, { letter: 'B', name: 'Health, $71 million', yes: 2117, no: 11056 }, { letter: 'C', name: 'Streets', yes: 2226, no: 10940 }, { letter: 'D', name: 'Senior housing, $10 million', yes: 2499, no: 10671 }] },

  { id: 'money', city: 'McAllen', election: 'mc-24', title: 'Limit campaign donations', about: 'Caps what one donor can give to people running for mayor or city commission.', petition: true, minutes: s('McAllen commission minutes, Aug. 19, 2024', 'https://mcallentx.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=15284,plainText=false)'), did: BALLOT, asks: [{ letter: 'A', name: 'Limit donations', yes: 22924, no: 17774 }] },
  { id: 'power', city: 'McAllen', election: 'mc-24', title: 'Let residents propose laws and recall officials', about: 'Lets residents use petitions to propose city laws, challenge them, or try to remove an elected official.', petition: true, minutes: s('McAllen commission minutes, Aug. 19, 2024', 'https://mcallentx.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=15284,plainText=false)'), did: BALLOT, asks: [{ letter: 'B', name: 'Allow it', yes: 26967, no: 13328 }] },

  { id: 'pay', city: 'Brownsville', election: 'bv-26', title: 'Raise pay for the mayor and commissioners', about: 'Pays $62,500 a year to the mayor and $50,000 to commissioners, but only to people elected for the first time after this.', vote: 'bv-2026-07-07-pay', did: 'to move it ahead', note: 'Two weeks later all seven members agreed to put it on the ballot. Voters passed 14 other charter changes the same day.', asks: [{ letter: 'D', name: 'Raise the pay', yes: 25537, no: 12708 }] },

  { id: 'sports', city: 'Odessa', election: 'od-26', title: 'Hotel tax for the Odessa Sports Complex', about: 'Adds up to 2% to the hotel tax to help pay for the sports complex.', council: { yes: 6, no: 0 }, minutes: odAug, did: BALLOT, asks: [{ letter: 'A', name: 'Add the tax', yes: 10609, no: 9416 }] },
  { id: 'pay', city: 'Odessa', election: 'od-26', title: 'Pay the mayor and council', about: 'Lets council approve pay of up to $4,000 a month for the mayor and $2,000 for each council member.', council: { yes: 6, no: 0 }, minutes: odAug, did: 'to put 43 charter questions on the ballot', asks: [{ letter: 'AA', name: 'Allow the pay', yes: 10196, no: 6971 }] },
  { id: 'secretary', city: 'Odessa', election: 'od-26', title: 'Let the city secretary live outside Odessa', about: 'Would have dropped the rule that the city secretary has to live in Odessa.', council: { yes: 6, no: 0 }, minutes: odAug, did: 'to put 43 charter questions on the ballot', note: 'This was the only one of the 43 charter questions voters turned down.', asks: [{ letter: 'II', name: 'Drop the rule', yes: 8309, no: 8554 }] },
]

/** The public vote added up by council district. `left` is what couldn't be placed in one district. Rows are in district order. */
interface ByDistrict { turnout: [number, number][]; counts: Record<string, { rows: [number, number][]; left: [number, number] }>; note: string; source: Source }
export const BY_DISTRICT: Partial<Record<City, ByDistrict>> = {
  'Corpus Christi': {
    turnout: [[14038, 36047], [17634, 39282], [15779, 38215], [19700, 41337], [22537, 43875]],
    counts: {
      fairwater: { rows: [[8766, 4126], [10955, 5019], [10256, 4249], [11955, 5964], [14539, 6639]], left: [669, 308] },
      crimetax: { rows: [[9793, 3103], [11998, 3830], [10806, 3663], [13693, 4096], [16406, 4648]], left: [753, 218] },
    },
    note: 'This site added these up from the county’s count for each precinct. The same report lists which precincts vote in each council race. Precinct 92 is in both District 2 and District 4, and the county doesn’t say which votes came from which side, so it’s left out of both. Precincts 16 and 72 cross a line too, but almost everyone who voted there lives on one side (762 of 777 people, and 590 of 595), so they’re counted on that side.',
    source: s('Nueces County official precinct count, attached to item 2, Nov. 17, 2026', 'https://corpuschristi.legistar.com/MeetingDetail.aspx?ID=1438303&GUID=4E547202-50D0-4298-BED3-9A56F486B175'),
  },
}

/** Votes where council chose not to send something to voters. */
const KEPT = ['sa-2026-10-29-separate', 'sa-2026-08-17-ballot', 'cc-2026-07-28-charterlater', 'ep-2026-02-17-charter', 'au-2026-07-30-recall', 'au-2026-07-30-finance']

export const councilVote = (q: Question): Vote | undefined => (q.vote ? data.votes.find((v) => v.id === q.vote) : undefined)
/** Null when the minutes say everyone voted yes but give no count. */
export const councilTally = (q: Question): Required<Tally> | null => { const t = councilVote(q)?.tally ?? q.council; return t ? { abstain: 0, ...t } : null }
export const questionsOf = (c: City) => QUESTIONS.filter((q) => q.city === c)
export const keptOf = (c: City) => KEPT.map((id) => data.votes.find((v) => v.id === id)!).filter((v) => v.city === c)
export const asksOf = (c: City) => questionsOf(c).flatMap((q) => q.asks)
export const electionsOf = (c: City) => [...new Set(questionsOf(c).map((q) => q.election))].map((e) => ELECTIONS[e])
export const passed = (a: Ask) => a.yes > a.no
/** Share who voted yes, of everyone who answered that question. */
export const share = (a: Ask) => (a.yes / (a.yes + a.no)) * 100
export const questionFor = (voteId: string) => QUESTIONS.find((q) => q.vote === voteId)
export const ALL_ASKS = QUESTIONS.flatMap((q) => q.asks).length

// Stop the build if a council vote is missing or belongs to another city, or a question has no source.
for (const q of QUESTIONS) {
  const v = councilVote(q)
  if (q.vote ? v?.city !== q.city : !q.minutes) throw new Error(`ballot.ts: ${q.city} ${q.id} has no council record`)
  if (!ELECTIONS[q.election]?.sources.length) throw new Error(`ballot.ts: ${q.city} ${q.id} has no official count`)
  if (!CITIES.includes(q.city) || QUESTIONS.some((o) => o !== q && o.city === q.city && o.id === q.id)) throw new Error(`ballot.ts: ${q.city} ${q.id} is listed twice`)
}
// District rows and what was left out have to add up to the official total.
for (const [c, d] of Object.entries(BY_DISTRICT)) for (const [id, { rows, left }] of Object.entries(d.counts)) {
  const ask = QUESTIONS.find((q) => q.city === c && q.id === id)!.asks[0], sum = (i: 0 | 1) => rows.reduce((t, r) => t + r[i], left[i])
  if (sum(0) !== ask.yes || sum(1) !== ask.no || rows.length !== d.turnout.length) throw new Error(`ballot.ts: ${c} ${id} districts don’t add up to the official count`)
}
for (const id of KEPT) if (!data.votes.some((v) => v.id === id)) throw new Error(`ballot.ts: ${id} is not in council.json`)
