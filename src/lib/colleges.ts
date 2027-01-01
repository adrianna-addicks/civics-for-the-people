import raw from '../data/colleges.json'
import type { City, Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })

/** `open` is set when nobody holds the seat. `area` is the part of the map a district covers. */
export interface Trustee { d: number; name: string; role?: string; before?: string; area?: string; since?: string; ends: string; open?: string; source: Source }
/** Big votes by the board. `yes` is left out when there's no count, and `uncounted` says what the record does say. `rounds` is for a question that took more than one vote. */
export interface BoardVote { on: string; title: string; about: string; yes?: number; no?: number; abstain?: number; note?: string; uncounted?: [string, string]; rounds?: { name: string; yes: number; no: number; note: string }[]; public?: { on: string; yes: number; no: number; who?: string }; sources: Source[] }
export type Kind = 'community' | 'state' | 'private' | 'business'
export interface School { id: number; name: string; kind: Kind; students: number | null; cost: number | null; finish: number | null; pay: number | null }
export const SCORECARD = (x: School) => `https://collegescorecard.ed.gov/school/?${x.id}`
export const KINDS: { kind: Kind; name: string; who: string; sources: Source[] }[] = [
  { kind: 'community', name: 'Community colleges', who: '', sources: [] },
  { kind: 'state', name: 'State universities', who: 'The governor picks the board, and the Texas Senate confirms it. Each university system has nine regents with six-year terms. They can’t charge a property tax.', sources: [s('UT System regents’ rules', 'https://www.utsystem.edu/sites/default/files/offices/board-of-regents/rules-regulations/10101.pdf'), s('Texas A&M System regents', 'https://www.tamus.edu/regents/?p=10808')] },
  { kind: 'private', name: 'Private nonprofit colleges', who: 'The public doesn’t vote on the board or pay a property tax for them.', sources: [] },
  { kind: 'business', name: 'For-profit schools', who: 'These are run as businesses. Most teach one trade, like nursing, welding or cosmetology.', sources: [] },
]

interface BoardMap { box: [number, number]; districts: { x: number; y: number; shape: string }[] }
/** Everything the page says about one city. A board with no `map` is elected by the whole college district, so its seats are places, not districts. */
export interface College {
  name: string; lead: [string, string]; live: string
  board: { about: string; find?: Source; trustees: Trustee[]; map?: BoardMap; next: [string, string]; notes: string[]; sources: Source[] }
  /** Cents per $100 of taxable value. */
  tax: { now: number; before: number; about: string; note: string; sources: Source[] }
  tuition: { about: string; rows: { who: string; year: number; per: string }[]; notes: string[]; sources: Source[] }
  votes: { about: string; list: BoardVote[] }
  schools: School[]; read: string; kinds: Partial<Record<Kind, string>>; who: string
}
const data = raw as unknown as Record<string, { read: string; map?: BoardMap; schools: School[] }>

// ---- San Antonio: Alamo Colleges
const AC = 'https://www.alamo.edu', BOOK = s('Board agendas and minutes', 'https://meetings.boardbook.org/Public/Organization/679')
const page = (n: number) => s('Alamo Colleges', `${AC}/about-us/leadership/board-of-trustees/trustee-profiles/district-${n}/`)
const ALAMO_TUITION = s('Alamo Colleges tuition and fees, 2026–27', `${AC}/49628e/siteassets/district/admission--aid/tuition--fees/fy-2026-27-tuition--fees-schedule.pdf`)
/** A year is 30 credit hours: 15 in fall and 15 in spring. Fees are $3 an hour, $25 a semester and $1 a semester. */
const alamoYear = (hour: number) => 30 * (hour + 3) + 2 * (25 + 1)
const SA: College = {
  name: 'Alamo Colleges', live: 'Bexar County',
  lead: ['You elect the board that runs Alamo Colleges.', 'It sets a property tax and the tuition for five community colleges. Two of its nine seats are empty right now.'],
  board: {
    about: 'The board has nine seats, one for each district in Bexar County. Terms are six years.', find: s('Look up your district by address', 'https://www.bexar.org/2231/Who-represents-me-Search'), map: data['San Antonio'].map,
    trustees: [
      { d: 1, name: 'Joe Alderete Jr.', role: 'Chair', before: 'Government affairs consultant. On San Antonio’s city council from 1977 to 1985.', since: 'June 2010', ends: 'May 2028', source: page(1) },
      { d: 2, name: 'Nobody right now', open: 'Gloria Ray resigned in October 2026. 13 people applied for the seat, and the board takes it up on January 12, 2027. Whoever it picks serves until May 2028.', ends: 'May 2028', source: s('Alamo Colleges, applicants', `${AC}/about-us/leadership/board-of-trustees/elections/`) },
      { d: 3, name: 'Anna Uriegas Bustamante', role: 'Secretary', before: 'Music teacher at Southside High School.', since: 'May 2008', ends: 'May 2028', source: page(3) },
      { d: 4, name: 'Dr. Lorena “Lorraine” Pulido', before: 'Works in communications. Managed public relations for VIA and the city.', since: 'December 2020', ends: 'May 2032', source: page(4) },
      { d: 5, name: 'Gerald Lopez', before: 'Small business owner. Former Northside ISD trustee.', since: 'May 2024', ends: 'May 2030', source: page(5) },
      { d: 6, name: 'Dr. Gene Sprague', role: 'Assistant secretary', before: 'Cardiology professor at UT Health San Antonio for 43 years.', since: 'May 1994', ends: 'May 2030', source: page(6) },
      { d: 7, name: 'Nobody right now', open: 'Dr. Yvonne Katz died in December 2026. She had served since 2012. The board hasn’t said how it will fill the seat.', ends: 'May 2030', source: s('Alamo Colleges, Dec. 2026', `${AC}/news--events/news/2026/12-december/acd-mourns-the-passing-of-trustee-dr.-yvonne-katz/`) },
      { d: 8, name: 'Dr. Clint Kingsbery', before: 'Works on keeping students enrolled at Texas A&M–San Antonio. Chair until June 2026.', since: '2014', ends: 'May 2032', source: page(8) },
      { d: 9, name: 'Robert Garcia', before: 'CPA who owns an accounting firm.', since: 'June 2026', ends: 'May 2032', source: s('Alamo Colleges, June 2026', `${AC}/news--events/news/2026/06-june/acd-board-welcomes-new-trustee-elects-new-officers/`) },
    ],
    next: ['May 2028', 'for Districts 1, 2 and 3. If only one person files for a seat, there’s no vote. That happened with Districts 5 and 7 in 2024, and Districts 4 and 8 in 2026.'],
    notes: ['There’s also a student trustee, David Bermejo, for 2026–27. He isn’t listed in the board’s roll calls.'],
    sources: [s('Alamo Colleges, board of trustees', `${AC}/trustee/`), s('Alamo Colleges, trustee terms', `${AC}/492302/siteassets/district/about-us/leadership/board-of-trustees/election-documents/trustee-appointment--elected-dates.pdf`), s('Bexar County district map', 'https://maps.bexar.org/arcgis/rest/services/AlamoColleges_BOT/MapServer')],
  },
  tax: { now: 16.665, before: 14.915, about: 'If you own a home in Bexar County, part of your property tax goes to Alamo Colleges, even if you never take a class. The rate went up in September 2026, from 14.915 cents to 16.665 cents per $100.', note: 'A rate above 16.6955 cents would have needed an election.', sources: [s('Alamo Colleges, notice to taxpayers, Sept. 2026', `${AC}/news--events/news/2026/09-september/notice-to-taxpayers/`), s('Alamo Colleges, tax hearing notice, Aug. 2026', `${AC}/news--events/news/2026/08-august/notice-of-tax-increase-2026`)] },
  tuition: {
    about: 'This is for any of the five Alamo Colleges. Where you live changes the price. Textbooks are included.',
    rows: ([['You live in Bexar County', 109], ['You live somewhere else in Texas', 180], ['You live outside Texas', 327]] as [string, number][]).map(([who, hour]) => ({ who, year: alamoYear(hour), per: `$${hour} a credit hour, plus fees` })),
    notes: ['Some programs, like nursing and welding, charge more.'], sources: [ALAMO_TUITION],
  },
  votes: {
    about: 'These are here because of the money, not because anyone voted no. This site read the minutes of 40 board meetings from January 2024 to September 2026 and didn’t find a no vote in any of them. Some minutes only say an item was approved.',
    list: [
      { on: '2026-09-15', title: 'Raise the college property tax', about: 'From 14.915 cents to 16.665 cents per $100 of property value. All of the increase pays for running the colleges.', yes: 9, no: 0, sources: [BOOK] },
      { on: '2026-06-13', title: 'Pass the 2026–27 budget', about: 'A $585.8 million budget for the five colleges.', sources: [BOOK] },
      { on: '2026-03-17', title: 'Set tuition for 2026–27', about: 'Kept it at $109 a credit hour for people who live in Bexar County.', sources: [BOOK, ALAMO_TUITION] },
      { on: '2025-01-28', title: 'Ask voters for $987 million', about: 'Put a bond on the ballot to build and fix up college buildings. It gets paid back with property taxes.', yes: 8, no: 0, note: 'Bustamante was absent.', public: { on: '2025-05-03', yes: 77322, no: 33734 }, sources: [BOOK, s('Bexar County official results, May 3, 2025', 'https://elections.bexar.gov/DocumentCenter/View/1226/May-3-2025-Official-Summary-Report-PDF')] },
    ],
  },
  schools: data['San Antonio'].schools, read: data['San Antonio'].read,
  who: 'You elect the board. All five are part of Alamo Colleges, and they’re paid for partly with your property tax.',
  kinds: { community: 'Northeast Lakeview is in Universal City, just outside San Antonio.', state: 'UTSA and UT Health San Antonio became one school, UT San Antonio, on September 1, 2025. The government still lists them apart.' },
}

// ---- Austin: Austin Community College
const ACC = 'https://offices.austincc.edu', HUB = 'https://infohub.austincc.edu/blog/2026'
const acc = (slug: string) => s('ACC', `${ACC}/board-of-trustees/board-members/${slug}/`)
const ACC_RESULTS = s('ACC, official results, Nov. 3, 2026', `${ACC}/community-and-government-affairs/acc-board-of-trustees-elections/november-3-2026-election-results/`)
const ACC_SEPT = s('ACC board minutes, Sept. 14, 2026', 'https://drive.google.com/file/d/139jsbC0haN5ur7LLAP4NqFAfVzw5dM21/view'), ACC_APRIL = s('ACC board minutes, April 6, 2026', 'https://drive.google.com/file/d/1jw_bhX-6pRfjPUwdBXgbbFg0Q9q4YGdd/view')
const ACC_PRICE = s('ACC tuition and costs', 'https://admissions.austincc.edu/tuition-costs/')
const LOCKED: [string, string] = ['ACC says the vote was unanimous.', 'The minutes for this meeting ask for a Google sign-in, so this site couldn’t check the count.']
const AUSTIN: College = {
  name: 'ACC', live: 'the ACC district',
  lead: ['You elect the board that runs Austin Community College.', 'It sets a property tax and the tuition. Everyone in the college district votes on all nine seats.'],
  board: {
    about: 'The board has nine seats, called places. They aren’t tied to neighborhoods, so every voter in the college district gets a say on all nine. Terms are six years, and three seats come up at a time.',
    trustees: [
      { d: 1, name: 'Dr. Gloria Gonzales-Dholakia', before: 'Vice president at Jeremiah Program, a nonprofit for single mothers in college. Former Leander ISD trustee.', since: 'December 2026', ends: 'November 2032', source: acc('gloria-gonzales-dholakia') },
      { d: 2, name: 'Gigi Edwards Bryant', role: 'Secretary', before: 'Business owner and public speaker.', since: 'December 2014', ends: 'November 2032', source: acc('gigi-edwards-bryant') },
      { d: 3, name: 'Dr. Nan McRaven', before: 'Owns a consulting firm. Used to work for Motorola and Travis County.', since: '2002', ends: 'November 2032', source: acc('dr-nan-mcraven') },
      { d: 4, name: 'Sean Hassan', before: 'Chair until December 2026.', since: 'December 2016', ends: 'November 2028', source: acc('sean-hassan') },
      { d: 5, name: 'Dr. Manny Gonzalez', role: 'Chair', before: 'Regional director for Western Governors University, an online college.', since: 'April 2022', ends: 'November 2028', source: acc('dr-manuel-gonzalez') },
      { d: 6, name: 'Steve Jackobs', role: 'Vice chair', before: 'Ran Capital IDEA, a job training nonprofit, from 1998 to 2022.', since: 'November 2022', ends: 'November 2028', source: acc('steve-jackobs') },
      { d: 7, name: '“S.O.P.H.I.” (Sherri) Taylor', before: 'Former Army National Guard officer with a master’s in education.', since: 'November 2024', ends: 'November 2030', source: acc('s-o-p-h-i-sherri-lynn-taylor') },
      { d: 8, name: 'Stephanie Gharakhanian', before: 'Worked as an employment and civil rights lawyer from 2013 to 2021.', since: 'December 2018', ends: 'November 2030', source: acc('stephanie-ann-gharakhanian') },
      { d: 9, name: 'Julie Ann Nitsch', before: 'ACC’s page doesn’t say what she does for work.', since: '2016', ends: 'November 2030', source: acc('julie-ann-nitsch') },
    ],
    next: ['November 2028', 'for Places 4, 5 and 6.'],
    notes: ['The district takes in the City of Austin and the Austin, Leander, Manor, Del Valle, Round Rock, Lockhart and Elgin school districts, plus some others.'],
    sources: [s('ACC, board of trustees', `${ACC}/board-of-trustees/`), s('ACC, trustee elections', `${ACC}/community-and-government-affairs/acc-board-of-trustees-elections/`), s('ACC, new officers, Dec. 2026', 'https://sites.austincc.edu/newsroom/2026/12/08/acc-board-of-trustees-welcome-newly-elected-trustee-swear-in-reelected-trustees-appoint-new-officers-3/')],
  },
  tax: { now: 10.3643, before: 10.34, about: 'If you own a home in the college district, part of your property tax goes to ACC, even if you never take a class. The rate went up a little in September 2026, from 10.34 cents to 10.3643 cents per $100.', note: 'ACC expects the average homestead bill to drop about 1%, because home values fell more than the rate went up.', sources: [s('ACC, new tax rate, Sept. 2026', `${HUB}/09/16/acc-approves-new-property-tax-rate-for-fy2026-27/`), ACC_SEPT, s('Community Impact, Oct. 2026', 'https://communityimpact.com/central-austin/government/where-austin-property-taxes-go-this-year/')] },
  tuition: {
    about: 'Where you live changes the price a lot. Fees are included here. Textbooks aren’t.',
    rows: ([['You live in the ACC district', 85], ['You live somewhere else in Texas', 286], ['You live outside Texas', 419]] as [string, number][]).map(([who, hour]) => ({ who, year: 30 * hour, per: `$${hour} a credit hour, fees included` })),
    notes: ['Living near Austin isn’t always enough. Voters in the part of Pflugerville ISD that’s outside the college district said no to joining in November 2026, so people there pay the higher price.', 'ACC has a free tuition program. You may qualify if you live in its service area and finished high school from 2024 to 2028, or earned a GED from July 2023 to August 2027.'],
    sources: [ACC_PRICE, s('ACC, paying for college', 'https://www.austincc.edu/paying-for-college/')],
  },
  votes: {
    about: 'These are here because of the money. ACC’s minutes name how each trustee voted, but not all of them are open to the public. This site has read two meetings so far, April 6 and September 14, 2026.',
    list: [
      { on: '2026-09-14', title: 'Set the college property tax', about: 'At 10.3643 cents per $100 of property value. That’s 9 cents to run the college and the rest to pay off debt.', yes: 7, no: 0, abstain: 1, note: 'Taylor abstained. Nitsch was absent.', sources: [ACC_SEPT] },
      { on: '2026-08-17', title: 'Ask Pflugerville ISD voters to join', about: 'Put it on the November ballot for the part of Pflugerville ISD that isn’t in the college district. Joining meant paying ACC’s property tax and getting the lower tuition.', uncounted: LOCKED, public: { on: '2026-11-03', yes: 16178, no: 27667, who: 'Then people there voted' }, sources: [s('ACC, Aug. 2026', `${HUB}/08/18/acc-board-approves-pflugerville-isd-annexation-election-key-details-employee-guidelines/`), ACC_RESULTS] },
      { on: '2026-07-06', title: 'Pass the 2026–27 budget', about: 'A $583 million budget. It gives most employees a 2% raise and a one-time payment.', uncounted: LOCKED, sources: [s('ACC, July 2026', `${HUB}/07/07/acc-board-of-trustees-approves-balanced-fy27-budget-with-employee-compensation-increase/`)] },
      { on: '2026-04-06', title: 'Keep tuition the same for 2026–27', about: 'It stays at $85 a credit hour, with fees, for people who live in the district.', yes: 6, no: 1, note: 'Taylor voted no. Gharakhanian and Nitsch were absent.', sources: [ACC_APRIL, ACC_PRICE] },
      { on: '2026-04-06', title: 'Put solar panels on a campus garage', about: 'Let the college work out a contract for solar panels on the roof of a Highland campus parking garage.', yes: 6, no: 1, note: 'Taylor voted no. Gharakhanian and Nitsch were absent.', sources: [ACC_APRIL] },
    ],
  },
  schools: data.Austin.schools, read: data.Austin.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'ACC has 11 campuses. The government counts them as one school.' },
}

// ---- McAllen: South Texas College
const STC = 'https://www.southtexascollege.edu/about/board/', stc = s('STC', STC), PACKETS = 'https://admin.southtexascollege.edu/president/agendas/board-archive.html'
const STC_PRICE = s('STC tuition and fee rates, 2026–27', 'https://finance.southtexascollege.edu/businessoffice/cashiers/rates.html'), STC_TAX = s('STC, tax rate, Sept. 2026', 'https://news.southtexascollege.edu/stc-board-votes-to-save-taxpayers-dollars-reduce-future-debt/')
const PORTAL = s('STC board meetings since June 2026', 'https://southtexascollege.portal.civicclerk.com/'), ARCHIVE = s('STC board packets through May 2026', PACKETS)
const MCALLEN: College = {
  name: 'South Texas College', live: 'Hidalgo or Starr County',
  lead: ['You elect the board that runs South Texas College.', 'It sets a property tax and the tuition for Hidalgo and Starr counties. You vote for one of its seven seats, the one for your district.'],
  board: {
    about: 'The board has seven seats, one for each district in Hidalgo and Starr counties. Terms are six years. STC lists McAllen under Districts 3 and 4.', find: s('See STC’s street maps of each district', `${STC}files/STC-Trustee-Districts.pdf`), map: data.McAllen.map,
    trustees: [
      { d: 1, name: 'Rose Benavidez', area: 'Starr County.', before: 'President of the Starr County Industrial Foundation.', since: 'November 2009', ends: 'May 2030', source: stc },
      { d: 2, name: 'Victoria Cantú', role: 'Secretary', area: 'La Joya, West Mission, Palmview, Sullivan City, Penitas and West Alton.', before: 'CEO of Children’s Education Station.', since: 'May 2018', ends: 'May 2030', source: stc },
      { d: 3, name: 'Paul R. Rodriguez', role: 'Chair', area: 'South McAllen, Southwest Pharr, Hidalgo, Sharyland, Southeast Mission and Granjeno.', before: 'CEO of Valley Land Title.', since: 'August 2012', ends: 'May 2028', source: stc },
      { d: 4, name: 'Dalinda Gonzalez-Alcantar', role: 'Vice chair', area: 'North McAllen, Northwest Pharr, Palmhurst, Northeast Mission and Southwest Edinburg.', before: 'CEO of the Boys & Girls Club of McAllen.', since: 'May 2022', ends: 'May 2028', source: stc },
      { d: 5, name: 'Dr. Alejo Salinas Jr.', area: 'Northwest Hidalgo County, Edinburg, North San Juan and Northeast Pharr.', before: 'Retired Hidalgo ISD superintendent.', since: 'May 1996', ends: 'May 2032', source: stc },
      { d: 6, name: 'David De Los Rios', area: 'Donna, South Alamo, South San Juan, Southeast Pharr, South Weslaco and Progreso.', before: 'STC’s page doesn’t say what he does for work.', since: 'May 2024', ends: 'May 2030', source: stc },
      { d: 7, name: 'Rina Castillo', area: 'Northeast Hidalgo County, North Weslaco, Mercedes, Edcouch, Elsa, La Villa, Monte Alto, Hargill, Northeast Alamo and Northeast Edinburg.', before: 'Community development agent for Prairie View A&M’s extension program.', since: 'May 2026', ends: 'May 2032', source: stc },
    ],
    next: ['May 2028', 'for Districts 3 and 4.'], notes: ['The map is drawn from the plan STC adopted in January 2022. Lines are simplified, so check STC’s street maps if you live near one.'],
    sources: [s('STC, board of trustees', STC), s('STC, trustee elections', `${STC}elections.html`)],
  },
  tax: { now: 16.2, before: 16.2, about: 'If you own a home in Hidalgo or Starr County, part of your property tax goes to South Texas College, even if you never take a class. The rate is 16.2 cents per $100, the same as last year.', note: 'Of that, 14 cents runs the college, the most voters have allowed. The other 2.2 cents pays off debt. The same rate can still mean a bigger bill if your home’s value went up.', sources: [STC_TAX, PORTAL] },
  tuition: {
    about: 'Where you live changes the price a little. Fees are included for most classes. Textbooks aren’t.',
    rows: ([['You live in Hidalgo or Starr County', 164], ['You live somewhere else in Texas', 174], ['You live outside Texas', 254]] as [string, number][]).map(([who, hour]) => ({ who, year: 30 * hour, per: `$${hour} a credit hour` })),
    notes: ['Nursing and other health programs cost $75 more a credit hour.'], sources: [STC_PRICE, s('STC, paying for college', 'https://www.southtexascollege.edu/pay-for-college/')],
  },
  votes: {
    about: 'These are here because of the money. This site searched STC’s minutes from January 2025 to October 2026 and found a no vote at five meetings. The biggest ones are here. A few sets of minutes are scanned pictures that can’t be searched.',
    list: [
      { on: '2026-09-22', title: 'Pay off debt early', about: 'Set the debt part of the tax at 2.2 cents per $100. The least it could charge was 1.68 cents. The extra, about $3.4 million, goes toward paying off bonds early. The full 16.2-cent rate passed the same day, but the minutes don’t give a count for that one.', yes: 6, no: 1, note: 'Benavidez voted no.', sources: [PORTAL] },
      { on: '2026-03-24', title: 'Set tuition for 2026–27', about: 'Approved in one vote with a group of other items. It’s $164 a credit hour for people who live in Hidalgo or Starr County.', uncounted: ['It passed.', 'The minutes don’t give a count.'], sources: [ARCHIVE, STC_PRICE] },
      { on: '2025-09-23', title: 'Keep the tax rate at 16.2 cents', about: 'This took two votes. A tax vote like this one needs five of the seven trustees. The first try got three. The board went into a closed meeting, came back and voted again.', rounds: [{ name: 'First vote', yes: 3, no: 4, note: 'It failed. Benavidez, Cantú, De Los Rios and Guzman voted no.' }, { name: 'Second vote', yes: 5, no: 2, note: 'It passed. Benavidez and Cantú voted no.' }], sources: [ARCHIVE] },
      { on: '2025-03-25', title: 'Set tuition and fees for 2025–26', about: 'The list of fees raised a parking permit from $25 to $35.', yes: 5, no: 1, note: 'Guzman voted no. He said he was against the parking increase. The minutes don’t list a vote for the chair, Salinas.', sources: [ARCHIVE] },
    ],
  },
  schools: data.McAllen.schools, read: data.McAllen.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'STC has campuses in both Hidalgo and Starr counties. The government counts them as one school.', state: 'UTRGV isn’t in McAllen. It’s next door in Edinburg, with another campus in Brownsville.' },
}

// ---- Brownsville: Texas Southmost College
const TSC = 'https://www.tsc.edu', DOCS = `${TSC}/assets/documents`, tsc = (slug: string) => s('TSC', `${TSC}/board-of-trustees/${slug}/`)
const TSC_MIN = (on: string, file: string) => s(`TSC board minutes, ${on}`, `${DOCS}/board_of_trustees/${file}`)
const TSC_AUG = TSC_MIN('Aug. 20, 2026', 'Minutes%20-%20Public%20Hearing%20and%20Regular%20Meeting%208-20-26%20SIGNED.pdf')
const SIX: [string, string] = ['Everyone there voted yes.', 'Six of the seven were there. Zavaleta was absent.']
const BROWNSVILLE: College = {
  name: 'Texas Southmost College', live: 'the TSC district',
  lead: ['You elect the board that runs Texas Southmost College.', 'It sets a property tax and the tuition. Everyone in the college district votes on all seven seats.'],
  board: {
    about: 'The board has seven seats, called places. They aren’t tied to neighborhoods, so every voter in the college district gets a say on all seven. Terms are six years.', find: s('See the county’s map of the TSC district', 'https://cameronvotes.maps.arcgis.com/apps/webappviewer/index.html?id=0b237a98210e41c5b9299d92d17f4f5f'),
    trustees: [
      { d: 1, name: 'J.J. De Leon', before: 'Longtime Brownsville ISD employee. Also elected to this board in 2018.', since: 'June 2026', ends: '2032', source: s('TSC, June 2026', `${TSC}/news/2026/06/newly-elected-trustees-sworn-in-at-texas-southmost-college/`) },
      { d: 2, name: 'Alejandra Aldrete', before: 'Runs parent and family engagement for Brownsville ISD.', since: 'November 2020', ends: '2032', source: tsc('alejandra-aldrete') },
      { d: 3, name: 'Dr. Tony Zavaleta', before: 'Retired college administrator and anthropologist. Former Brownsville city commissioner.', since: '2016', ends: '2028', source: tsc('dr-tony-zavaleta') },
      { d: 4, name: 'Delia Sáenz', role: 'Chair', before: 'Retired elementary school teacher.', since: 'August 2019', ends: '2028', source: tsc('delia-saenz') },
      { d: 5, name: 'Edgar E. Garcia', before: 'Physician associate at an urgent care.', since: 'August 2024', ends: '2028', source: tsc('edgar-garcia') },
      { d: 6, name: 'Edward C. Camarillo', role: 'Secretary', before: 'Executive director of Sunshine Haven. Brownsville city commissioner for six years, starting in 2005.', since: 'June 2024', ends: '2030', source: tsc('edward-camarillo') },
      { d: 7, name: 'Dr. Norma Lopez-Harris', role: 'Vice chair', before: 'Pharmacist.', since: 'June 2024', ends: '2030', source: tsc('dr-norma-lopez-harris') },
    ],
    next: ['May 2028', 'for Places 3, 4 and 5.'], notes: [],
    sources: [s('TSC, board of trustees', `${TSC}/board-of-trustees/`), s('TSC, elections', `${TSC}/board-of-trustees/elections/`), s('TSC catalog, 2023–24', `${DOCS}/catalogs/Texas_Southmost_College_Catalog_2023-2024.pdf`)],
  },
  tax: { now: 9.9734, before: 11.809, about: 'If you own a home in the college district, part of your property tax goes to Texas Southmost College, even if you never take a class. The rate went down in August 2026, from 11.809 cents to 9.9734 cents per $100.', note: 'This is the highest rate the board could set without an election.', sources: [TSC_AUG, s('TSC, tax impact statement, Aug. 2026', `${DOCS}/finance/TaxPayer%20Impact%20Statement%201.pdf`), s('TSC, tax rate notice, Aug. 2026', `${DOCS}/departments/finance_administration/Notice%20of%20Public%20Meeting%20on%20Tax%20Rates%20update.pdf`)] },
  tuition: {
    about: 'Where you live changes the price. Fees are included for a regular load of classes. Textbooks aren’t. For people in the district, it went up this year from $2,150 a semester to $2,300.',
    rows: ([['You live in the TSC district', 2300], ['You live somewhere else in Texas', 2675], ['You live outside Texas', 3425]] as [string, number][]).map(([who, half]) => ({ who, year: 2 * half, per: `$${half.toLocaleString('en-US')} a semester, fees included` })),
    notes: ['Some classes and labs cost extra.'], sources: [s('TSC tuition and fee schedule', `${TSC}/student-resources/student-services/tuition-and-fee-schedule/`)],
  },
  votes: {
    about: 'These are here because of the money, not because anyone voted no. This site hasn’t found a no vote in the TSC minutes it has read, but it hasn’t read them all. Most are scanned pictures that can’t be searched.',
    list: [
      { on: '2026-11-19', title: 'Start borrowing for building repairs', about: 'Let the college’s financial advisers get an offer for a loan to fix and improve campus buildings. It would come back to the board before the college borrows.', sources: [TSC_MIN('Nov. 19, 2026', 'Minutes%20-%20Regular%20Meeting%2011.19.26%20SIGNED.pdf')] },
      { on: '2026-08-20', title: 'Lower the college property tax', about: 'From 11.809 cents to 9.9734 cents per $100 of property value.', uncounted: SIX, sources: [TSC_AUG] },
      { on: '2026-08-20', title: 'Pass the 2026–27 budget', about: 'It includes a 2% raise for every employee. The minutes don’t give the total.', uncounted: SIX, sources: [TSC_AUG] },
    ],
  },
  schools: data.Brownsville.schools, read: data.Brownsville.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'TSC has two locations in Brownsville.', state: 'UTRGV has a campus in Brownsville. Its other main campus is in Edinburg, and these numbers cover both.' },
}

export const COLLEGES: Partial<Record<City, College>> = { 'San Antonio': SA, Austin: AUSTIN, McAllen: MCALLEN, Brownsville: BROWNSVILLE }
for (const [city, { board: { trustees, map } }] of Object.entries(COLLEGES)) if (trustees.some((t, i) => t.d !== i + 1) || (map && map.districts.length !== trustees.length)) throw new Error(`colleges.ts: ${city}’s trustees and seats don’t match`)
