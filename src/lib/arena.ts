import type { Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })
export const TERM = s('Term sheet, City of San Antonio (PDF)', 'https://www.sa.gov/files/assets/main/v/1/initiatives/sports-amp-entertainment-district/sports-entertainment-district-term-sheet.pdf')
const NOV = s('KSAT, Nov. 20, 2026', 'https://www.ksat.com/news/local/2026/11/20/four-things-to-know-about-next-steps-for-downtown-spurs-arena/')
const JUN = s('KSAT, June 18, 2026', 'https://www.ksat.com/news/local/2026/06/18/why-san-antonio-hasnt-started-arena-negotiations-with-the-spurs-yet/')
const AUG = s('KSAT, Aug. 17, 2026', 'https://www.ksat.com/news/local/2026/08/17/san-antonio-city-council-bats-down-2nd-arena-funding-vote/')
const MAY = s('Focus on San Antonio, May 2026', 'https://focusonsanantonio.com/san-antonio-council-oks-spurs-arena-district-contracts/')
const JAN = s('Community Impact, Jan. 16, 2026', 'https://communityimpact.com/san-antonio/government/san-antonio-spurs-to-purchase-30m-in-sports-and-entertainment-district/')
const STONE = s('Stone Planning analysis (PDF)', 'https://sanantonioreport.org/wp-content/uploads/2025/08/Stone-Planning-SSE-Economic-Impacts.pdf')
const CSL = s('CSL district study, City of San Antonio (PDF)', 'https://www.sa.gov/files/assets/main/v/2/initiatives/sports-amp-entertainment-district/san-antonio-sports-ent-district-economic-impact-analysis.pdf')
const SAR = s('San Antonio Report on the studies', 'https://sanantonioreport.org/spurs-economic-analysis-stone-csl-study/')
const TPR = s('Texas Public Radio, July 31, 2025', 'https://www.tpr.org/government-politics/2025-07-31/report-says-a-new-spurs-arena-to-generate-an-extra-300-million-annually-but-some-critics-doubt-that')
const JUNR = s('San Antonio Report, June 2026', 'https://sanantonioreport.org/san-antonio-update-spurs-arena-project-marvel/')
const MIN25 = s('Aug. 21, 2025 minutes, pages 3 to 6', 'https://webapp9.sanantonio.gov/ArchSearch_mod/Viewer2.aspx?Id={152B2718-1311-4C92-A08A-81AADEA41430}&DocTitle=City%20Council%20Record&PageNo=&TotalPages=&MimeType=application/pdf&RelatedDocs=')
const MIN26 = s('Sept. 10, 2026 minutes, pages 10 to 14', 'https://webapp9.sanantonio.gov/ArchSearch_mod/Viewer2.aspx?Id={982EBC29-69EF-4560-9B60-7E4EB0B487AB}&DocTitle=City%20Council%20Record&PageNo=&TotalPages=&MimeType=application/pdf&RelatedDocs=')
const PROP = s('Ballotpedia', 'https://ballotpedia.org/Bexar_County,_Texas,_Proposition_B,_Increase_Hotel_Occupancy_Tax_to_Fund_San_Antonio_Spurs_Arena_Venue_Project_Measure_(November_2025)')

export const VERIFIED = '2026-12-25'

export type Rung = 'proposed' | 'authorized' | 'signed' | 'paid'
export const RUNGS: { id: Rung; label: string; means: string }[] = [
  { id: 'proposed', label: 'Proposed', means: 'Written down, but no one is legally bound.' },
  { id: 'authorized', label: 'Authorized', means: 'The body in charge gave permission.' },
  { id: 'signed', label: 'Signed', means: 'A contract makes it a legal duty.' },
  { id: 'paid', label: 'Paid', means: 'Money has left the account.' },
]

/** How far each amount has gone. "unknown" marks where the public record on file runs out. */
export const MONEY: { what: string; amount: string; reached: Rung; unknown: Rung[]; note: string; sources: Source[] }[] = [
  { what: 'City share of the arena', amount: 'Up to $489 million', reached: 'proposed', unknown: [], note: 'Capped at $489 million or 38% of the cost, whichever is less. The final agreements still need a council vote.', sources: [TERM, NOV] },
  { what: 'County share of the arena', amount: 'Up to $311 million', reached: 'authorized', unknown: [], note: 'Voters approved the tax that funds it in November 2025. The final agreements were still being negotiated.', sources: [TERM, PROP, NOV] },
  { what: 'Spurs share of the arena', amount: 'At least $500 million', reached: 'proposed', unknown: [], note: 'The term sheet also has the team cover every cost overrun.', sources: [TERM] },
  { what: 'Land for the arena', amount: '$60 million', reached: 'authorized', unknown: ['signed'], note: 'About $115 million once financing is counted. The city expects the sale to close in early 2027.', sources: [MIN26, NOV] },
  { what: 'Federal property nearby', amount: '$30 million', reached: 'authorized', unknown: ['signed', 'paid'], note: 'Council approved the purchase using the Spurs’ money. Closing has not been checked against a city record.', sources: [JAN] },
  { what: 'District program manager', amount: 'Up to $6 million', reached: 'authorized', unknown: ['signed', 'paid'], note: 'Accenture, first phase through March 30, 2027. Payments are not on file.', sources: [MAY] },
  { what: 'Study of city service costs', amount: '$350,000', reached: 'authorized', unknown: ['signed', 'paid'], note: 'MuniCap. $316,350 plus a $33,650 cushion. Payments are not on file.', sources: [MAY] },
]

export const STAGES: { name: string; ask: string; state: string; text: string }[] = [
  { name: 'Proposal', ask: 'What is being considered?', state: 'Done', text: 'A $1.3 billion arena at Hemisfair, owned by a city-controlled entity and leased to the Spurs for 30 years.' },
  { name: 'Homework', ask: 'What studies support it?', state: 'Partly done', text: 'Two economic studies came before the 2025 vote. The study of city service costs was ordered in May 2026, after it.' },
  { name: 'Authorization', ask: 'What was approved?', state: 'Under way', text: 'The outline, the county’s tax and the land purchase are approved. The final agreements are not.' },
  { name: 'Execution', ask: 'What was signed and spent?', state: 'Not yet', text: 'No final arena agreement had been signed as of November 2026.' },
  { name: 'Accountability', ask: 'Was the promise kept?', state: 'Not yet', text: 'Nothing is due yet. The promises are listed below so they can be checked later.' },
]

export const REGISTER: { date: string; who: string; what: string; result: string; voteId?: string; sources: Source[] }[] = [
  { date: '2025-08-21', who: 'City Council', what: 'Pause talks until an independent economic study is done', result: 'Failed 4–7', voteId: 'sa-2025-08-21-pause', sources: [MIN25] },
  { date: '2025-08-21', who: 'City Council', what: 'Approve the nonbinding term sheet', result: 'Passed 7–4', voteId: 'sa-2025-08-21-termsheet', sources: [MIN25, TERM] },
  { date: '2025-11-04', who: 'Bexar County voters', what: 'Proposition B: raise the county hotel tax to fund the county’s share', result: 'Passed with about 52%', sources: [PROP] },
  { date: '2026-01-15', who: 'City Council', what: 'Offer $30 million for federal property, paid with Spurs money', result: 'Passed unanimously', sources: [JAN] },
  { date: '2026-05-07', who: 'City Council', what: 'Hire MuniCap to study service costs and revenue', result: 'Passed 10–1', sources: [MAY] },
  { date: '2026-05-07', who: 'City Council', what: 'Hire Accenture to manage the district program', result: 'Passed 10–1', sources: [MAY] },
  { date: '2026-08-17', who: 'City Council', what: 'Put the city’s $489 million on the November ballot', result: 'Failed 5–6', voteId: 'sa-2026-08-17-ballot', sources: [AUG] },
  { date: '2026-09-10', who: 'City Council', what: 'Require a finance plan for the Midtown tax zone', result: 'Passed 10–1', voteId: 'sa-2026-09-10-amend', sources: [MIN26] },
  { date: '2026-09-10', who: 'City Council', what: 'Buy the arena land and extend the Midtown tax zone to 2060', result: 'Passed 7–2, two abstaining', voteId: 'sa-2026-09-10-land', sources: [MIN26] },
  { date: '2026-11-19', who: 'University of Texas regents', what: 'Authorize selling the 13.6-acre site to the city', result: 'Approved', sources: [NOV] },
]

export const HOMEWORK: { study: string; by: string; when: string; order: 'before' | 'after' | 'missing'; text: string; sources: Source[] }[] = [
  { study: 'Economic impact of an arena', by: 'Stone Planning, hired by the Spurs', when: 'January 2025', order: 'before', text: 'The source of the $318 million a year estimate. It calls itself independent. Mayor Jones still asked for one the team had not paid for.', sources: [STONE, SAR] },
  { study: 'Economic impact of the district', by: 'Conventions, Sports & Leisure, hired by the city', when: 'July 2025', order: 'before', text: 'Covers the projects around the arena. For the arena itself, it reviewed a summary of the other consultants’ findings.', sources: [CSL, TPR] },
  { study: 'New independent analysis of the arena', by: 'Requested by Mayor Jones', when: 'August 2025', order: 'missing', text: 'Council voted against waiting for one. No finished study was found in the records checked. That does not prove none exists.', sources: [MIN25] },
  { study: 'What the district will cost in police, fire and upkeep', by: 'MuniCap, hired by the city', when: 'Ordered May 2026, due September 2026', order: 'after', text: 'The city manager said talks with the Spurs would wait for it. The results were not found in the records checked.', sources: [JUN, MAY] },
  { study: 'Downtown access and mobility', by: 'Consultant not named in coverage', when: 'Contract scheduled for a vote June 18, 2026', order: 'after', text: 'A $500,000 study. Whether the contract passed has not been checked.', sources: [JUN] },
  { study: 'Appraisal of the arena site', by: 'City of San Antonio', when: 'Under way in June 2026', order: 'after', text: 'The city estimated about $60 million before the appraisal was finished.', sources: [JUNR] },
]

export const PROMISES: { promise: string; who: string; measure: string; due: string }[] = [
  { promise: 'Cover every construction overrun', who: 'Spurs', measure: 'Any cost above the city and county shares', due: 'During construction' },
  { promise: 'Community benefits', who: 'Spurs', measure: '$2.5 million a year, $75 million over 30 years', due: 'Each year of the lease' },
  { promise: 'Private development nearby', who: 'Spurs and developers', measure: 'About $500 million in new taxable value, then $900 million more', due: 'First part by opening; the rest over about 12 years' },
  { promise: 'Keep the team in San Antonio', who: 'Spurs', measure: 'Home games at the arena, with a few exceptions', due: '30 years' },
  { promise: 'Rent', who: 'Spurs', measure: '$4 million in the first year, rising 2% a year', due: 'From completion' },
  { promise: 'Pay full-time arena workers at least the city’s entry wage', who: 'Spurs', measure: 'Wage records', due: 'During the lease' },
]

export const CHANGES: { what: string; was: string; now: string; why: string; sources: Source[] }[] = [
  { what: 'Community benefits', was: '$30 million', now: '$75 million', why: 'As described by Council Member Meza Gonzalez on August 21, 2025, over the last few weeks of talks.', sources: [MIN25] },
  { what: 'End of the Midtown tax zone', was: '2041', now: '2060, or sooner if the finance plan allows', why: 'Extended when council approved the land purchase and three cultural projects.', sources: [MIN26] },
  { what: 'Opening', was: '2032–33 season', now: 'July 2030, hoped for', why: 'The first date is from the term sheet. The second is the Spurs’ stated goal in November 2026.', sources: [TERM, NOV] },
]

export const OPEN: { kind: 'Undecided' | 'Possible risk' | 'Unanswered'; title: string; text: string; sources: Source[] }[] = [
  { kind: 'Undecided', title: 'The final agreements', text: 'The Spurs hoped to finish talks by the end of 2026. Council must approve the contracts.', sources: [NOV] },
  { kind: 'Undecided', title: 'A bond vote in May 2027', text: 'The city’s share depends on voters passing a bond with about $34 million in downtown transportation work. If it fails, the city manager said the city would have to reexamine the plan.', sources: [TERM, NOV] },
  { kind: 'Undecided', title: 'Whether the city shares arena revenue', text: 'Mayor Jones has pushed for it. The Spurs’ lawyer said their position will not change.', sources: [NOV] },
  { kind: 'Possible risk', title: 'If the city’s revenue falls short', text: 'The city plans to repay its bonds from arena rent, ground rent, property tax from new development and hotel-related state taxes. The term sheet has the Spurs and developers guarantee the development part. Final terms are not written.', sources: [TERM, AUG] },
  { kind: 'Unanswered', title: 'What will the district cost to run?', text: 'The study of police, fire and maintenance costs was due in September 2026.', sources: [JUN] },
]

export const LIBRARY: { source: Source; kind: string; note: string }[] = [
  { source: TERM, kind: 'City document', note: 'The outline, as the city posted it before the vote. Council approved “substantially similar” terms. Sections 2, 6, 12, 15 and 16 and Attachment III.' },
  { source: MIN25, kind: 'City minutes', note: 'Both August 2025 roll calls and the debate.' },
  { source: MIN26, kind: 'City minutes', note: 'The land purchase and its amendment.' },
  { source: CSL, kind: 'City-commissioned study', note: 'District economics.' },
  { source: STONE, kind: 'Spurs-commissioned study', note: 'Arena economics.' },
  { source: NOV, kind: 'News', note: 'Latest status, the regents’ vote and the bond condition.' },
  { source: AUG, kind: 'News', note: 'The four revenue sources.' },
  { source: JUN, kind: 'News', note: 'Studies ordered before talks began.' },
  { source: MAY, kind: 'News', note: 'The two May 2026 contracts.' },
  { source: JAN, kind: 'News', note: 'The federal property purchase.' },
  { source: PROP, kind: 'Reference', note: 'The county election result.' },
]
