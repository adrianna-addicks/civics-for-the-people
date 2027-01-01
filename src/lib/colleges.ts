import raw from '../data/colleges.json'
import type { City, Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })

/** `open` is set when nobody holds the seat. `area` is the part of the map a district covers. `seat` is the name of a seat that isn’t a district on the map, like “At large”. Those go last. */
export interface Trustee { d: number; seat?: string; name: string; role?: string; before?: string; area?: string; since?: string; ends: string; open?: string; source: Source }
/** Big votes by the board. `yes` is left out when there's no count, and `uncounted` says what the record does say. `when` is shown in place of the date when the record doesn’t give one. `rounds` is for a question that took more than one vote. */
export interface BoardVote { on: string; when?: string; title: string; about: string; yes?: number; no?: number; abstain?: number; note?: string; uncounted?: [string, string]; rounds?: { name: string; yes: number; no: number; note: string }[]; public?: { on: string; yes: number; no: number; who?: string }; sources: Source[] }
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
/** Everything the page says about one city. A board with no `map` is elected by the whole college district, so its seats are places, not districts. `unit` is for boards that call them something else. */
export interface College {
  name: string; lead: [string, string]; live: string
  /** Where the college is based, when people in this city don’t vote on its board or pay its tax. */
  away?: string
  /** `wide` is the heading over the `seat` buttons, when not everybody votes on those. */
  board: { about: string; unit?: string; wide?: string; find?: Source; trustees: Trustee[]; map?: BoardMap; next: [string, string]; notes: string[]; sources: Source[] }
  /** Cents per $100 of taxable value. `proposed` is set when this site couldn’t confirm the final vote on the new rate. */
  tax: { now: number; before: number; proposed?: boolean; about: string; note: string; sources: Source[] }
  tuition: { about: string; rows: { who: string; year: number; per: string }[]; notes: string[]; sources: Source[] }
  votes: { about: string; list: BoardVote[] }
  schools: School[]; read: string; kinds: Partial<Record<Kind, string>>; who: string
}
const data = raw as unknown as Record<string, { read: string; map?: BoardMap; schools: School[] }>
/** Tuition when a college lists its price by the semester. */
const semesters = ([who, semester]: [string, number]) => ({ who, year: 2 * semester, per: `$${semester.toLocaleString('en-US')} a semester for 15 credit hours` })
/** What to say when the minutes don’t count the votes. */
const MC_ALL: [string, string] = ['Everyone there voted yes.', 'The minutes don’t give a count.'], SPC_ALL = MC_ALL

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
/** ACC prints each meeting’s minutes in a later meeting’s packet. */
const ACC_PACKET = s('ACC board packet, Sept. 2026, with July and August minutes', 'https://drive.google.com/file/d/11JDYKzM8x6_ihEezLcD9-sL5LUG88oyW/view'), ACC_LAND = s('ACC board packet, April 2026, with March minutes', 'https://drive.google.com/file/d/1ZVDqgnEF7mJ5cHAs-ybeEsKOohH7Cl-j/view')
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
    about: 'These are here because of the money. ACC’s minutes name how each trustee voted. This site read the ones from December 2025 to November 2026 and found a no vote at three meetings: March 3, April 6 and July 6.',
    list: [
      { on: '2026-09-14', title: 'Set the college property tax', about: 'At 10.3643 cents per $100 of property value. That’s 9 cents to run the college and the rest to pay off debt.', yes: 7, no: 0, abstain: 1, note: 'Taylor abstained. Nitsch was absent.', sources: [ACC_SEPT] },
      { on: '2026-08-17', title: 'Ask Pflugerville ISD voters to join', about: 'Put it on the November ballot for the part of Pflugerville ISD that isn’t in the college district. Joining meant paying ACC’s property tax and getting the lower tuition.', yes: 7, no: 0, note: 'Nitsch and Taylor were absent.', public: { on: '2026-11-03', yes: 16178, no: 27667, who: 'Then people there voted' }, sources: [ACC_PACKET, s('ACC, Aug. 2026', `${HUB}/08/18/acc-board-approves-pflugerville-isd-annexation-election-key-details-employee-guidelines/`), ACC_RESULTS] },
      { on: '2026-07-06', title: 'Pass the 2026–27 budget', about: 'A $583 million budget. The first vote was about raises. Gharakhanian and Nitsch were absent, and five yes votes is a majority of the nine seats.', rounds: [{ name: 'First vote', yes: 4, no: 3, note: 'A 2.5% raise, and wait on a one-time payment. It failed. Hassan, Gonzalez and Jackobs voted no.' }, { name: 'Final vote', yes: 7, no: 0, note: 'The budget, with a 2% raise and a one-time payment for most employees. It passed.' }], sources: [ACC_PACKET, s('ACC, July 2026', `${HUB}/07/07/acc-board-of-trustees-approves-balanced-fy27-budget-with-employee-compensation-increase/`)] },
      { on: '2026-04-06', title: 'Keep tuition the same for 2026–27', about: 'It stays at $85 a credit hour, with fees, for people who live in the district.', yes: 6, no: 1, note: 'Taylor voted no. Gharakhanian and Nitsch were absent.', sources: [ACC_APRIL, ACC_PRICE] },
      { on: '2026-04-06', title: 'Put solar panels on a campus garage', about: 'Let the college work out a contract for solar panels on the roof of a Highland campus parking garage.', yes: 6, no: 1, note: 'Taylor voted no. Gharakhanian and Nitsch were absent.', sources: [ACC_APRIL] },
      { on: '2026-03-03', title: 'Buy land in southeast Travis County', about: 'Let the college buy property there.', yes: 6, no: 1, note: 'Edwards Bryant voted no. Nitsch and Taylor were absent.', sources: [ACC_LAND] },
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
      { on: '2026-07-28', title: 'Pass the 2026–27 budget', about: 'It has about $261 million for running the college.', uncounted: ['It passed.', 'The minutes don’t give a count.'], sources: [PORTAL] },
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
    about: 'These are here because of the money, not because anyone voted no. This site read TSC’s posted minutes from January 2025 to November 2026 and didn’t find a no vote in any of them. Most are scanned pictures, so a computer had to read them, and it can miss things.',
    list: [
      { on: '2026-11-19', title: 'Start borrowing for building repairs', about: 'Let the college’s financial advisers get an offer for a loan to fix and improve campus buildings. It would come back to the board before the college borrows.', sources: [TSC_MIN('Nov. 19, 2026', 'Minutes%20-%20Regular%20Meeting%2011.19.26%20SIGNED.pdf')] },
      { on: '2026-08-20', title: 'Lower the college property tax', about: 'From 11.809 cents to 9.9734 cents per $100 of property value.', uncounted: SIX, sources: [TSC_AUG] },
      { on: '2026-08-20', title: 'Pass the 2026–27 budget', about: 'It includes a 2% raise for every employee. The minutes don’t give the total.', uncounted: SIX, sources: [TSC_AUG] },
      { on: '2026-06-18', title: 'Raise tuition for 2026–27', about: 'From $2,150 to $2,300 a semester, with fees, for someone who lives in the district and takes a regular load.', sources: [TSC_MIN('June 18, 2026', 'Minutes%20-%20Regular%20Meeting%206-18-26%20SIGNED.pdf')] },
    ],
  },
  schools: data.Brownsville.schools, read: data.Brownsville.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'TSC has two locations in Brownsville.', state: 'UTRGV has a campus in Brownsville. Its other main campus is in Edinburg, and these numbers cover both.' },
}

// ---- Houston: Houston City College
const HCC = 'https://www.hccs.edu', HB = `${HCC}/about-us/board-of-trustees/`, hcc = (slug: string) => s('HCC', `${HB}${slug}/`)
const HCC_TAX = s('HCC, tax rate notices, 2026', `${HCC}/policies-procedures-financial-transparency--disclosures/financial-transparency--public-disclosures/truth-in-taxation/`), HCC_BOOK = s('HCC budget book, 2026–27', `${HCC}/media/hccsedu/content-assets/documents/paying-for-college/FY2027-Approved-Budget-remediated.pdf`)
/** 30 credit hours. Tuition, general and technology fees are by the hour. The activity fee stops at $12 a semester, and the recreation fee is $6 a semester. */
const hccYear = (hour: number) => 30 * (hour - 1) + 2 * (12 + 6)
const HOUSTON: College = {
  name: 'Houston City College', live: 'the HCC district',
  lead: ['You elect the board that runs Houston City College.', 'It sets a property tax and the tuition. You vote for one of its nine seats, the one for your district. It was called Houston Community College until 2025.'],
  board: {
    about: 'The board has nine seats, one for each district. Terms are six years.', find: s('See HCC’s map of each district', `${HB}district-maps/`), map: data.Houston.map,
    trustees: [
      { d: 1, name: 'Monica Flores Richart', before: 'Lawyer.', since: 'January 2020', ends: 'December 2031', source: hcc('monica-flores-richart') },
      { d: 2, name: 'Renee Jefferson Patterson', before: 'Started SaraDonna Designs, a design firm.', since: 'February 2025', ends: 'December 2031', source: hcc('renee-jefferson-patterson') },
      { d: 3, name: 'Dr. Adriana Tamez', before: 'Educator and former middle school principal. First elected in 2013.', ends: 'December 2027', source: hcc('adriana-tamez-ed-d') },
      { d: 4, name: 'Laolu Davies-Yemitan', before: 'Runs Five Woods Realty, which builds affordable housing.', since: 'January 2024', ends: 'December 2029', source: hcc('laolu-davies-yemitan') },
      { d: 5, name: 'Sean Cheben', role: 'Vice chair', before: 'Chemical engineer who went to work for Chevron in 2007.', since: 'January 2024', ends: 'December 2029', source: hcc('sean-cheben') },
      { d: 6, name: 'Dave Wilson', before: 'Electrical contractor who opened an apprenticeship school. Held the District 2 seat from 2014 to 2019.', since: 'January 2022', ends: 'December 2027', source: hcc('dave-wilson') },
      { d: 7, name: 'Dr. Cynthia Lenton-Gary', role: 'Secretary', before: 'Former chemist. Used to be on the Fort Bend ISD board.', since: 'January 2020', ends: 'December 2031', source: hcc('cynthia-lenton-gary-phd') },
      { d: 8, name: 'Eva Loredo', role: 'Chair', before: 'Retired principal of Gallegos Elementary. First elected in 2009.', ends: 'December 2027', source: hcc('eva-l-loredo') },
      { d: 9, name: 'Dr. Pretta VanDible Stallworth', before: 'Engineer. First elected to this seat in December 2017. Also on the board from 1989 to 1993.', ends: 'December 2029', source: hcc('pretta-vandible-stallworth-phd-pmp') },
    ],
    next: ['November 2, 2027', 'for Districts 3, 6 and 8.'],
    notes: ['Not all of Houston is in this district. HCC’s map shows Lone Star College to the north and San Jacinto College to the east. Those colleges have their own boards and their own taxes.', 'The map is drawn from HCC’s 2023 district map. Lines are simplified, so check HCC’s maps if you live near one.'],
    sources: [s('HCC, board of trustees', HB), s('HCC, trustee terms and elections', `${HB}board-of-trustee-elections/`), s('HCC, official results, Nov. 4, 2025', `${HCC}/media/hccsedu/content-assets/documents/about-us/leadership/board-of-trustees/trustee-elections/20251117_Order-Canvassing-Returns--Declaring-Results_HCC-Trustee-Elections-(1).pdf`), s('HCC, trustees sworn in, Jan. 2024', 'https://er.hccs.edu/about-hcc/news/articles/three-hcc-board-of-trustees-sworn-into-office-jan-10.html'), s('HCC, trustees sworn in, Jan. 2022', 'https://acp.hccs.edu/about-hcc/news/articles/2021/newly-elected-re-elected-hcc-trustees-sworn-into-office.html'), s('Ballotpedia, Monica Richart', 'https://ballotpedia.org/Monica_Richart'), s('Ballotpedia, Cynthia Lenton-Gary', 'https://ballotpedia.org/Cynthia_Lenton-Gary')],
  },
  tax: { now: 9.8802, before: 9.8802, about: 'If you own a home in the college district, part of your property tax goes to Houston City College, even if you never take a class. The rate is 9.8802 cents per $100, the same as last year.', note: 'The same rate can still mean a bigger bill if your home’s value went up. If you live in the home, HCC takes 17% off its value, or $5,000 if that’s more, before it figures the tax.', sources: [HCC_TAX, HCC_BOOK] },
  tuition: {
    about: 'Where you live changes the price a lot. Fees are included here. Textbooks aren’t.',
    rows: ([['You live in the HCC district', 84.5], ['You live somewhere else in Texas', 180.5], ['You live outside Texas', 227]] as [string, number][]).map(([who, hour]) => ({ who, year: hccYear(hour), per: `$${hour.toFixed(2).replace('.00', '')} a credit hour, fees included` })),
    notes: ['Most online classes cost $42 more each.'], sources: [s('HCC tuition and costs', `${HCC}/paying-for-college/tuition--cost/`)],
  },
  votes: {
    about: 'HCC is moving its board records to a new website, and its old agendas and minutes aren’t posted right now. You have to ask for them. So this list comes from its budget book, its notices and one news report. There could be votes with a no that aren’t here.',
    list: [
      { on: '2026-10-07', when: 'Before the October 7, 2026 hearing', title: 'Propose the same tax rate as last year', about: 'This vote put the 9.8802-cent rate up for a public hearing. HCC says the board adopted it, but it hasn’t posted the count for the final vote.', yes: 8, no: 0, note: 'Tamez was absent.', sources: [HCC_TAX] },
      { on: '2026-08-31', when: 'For the year that started September 1, 2026', title: 'Pass the 2026–27 budget', about: 'A $509.6 million budget to run the college. Tuition stayed the same.', uncounted: ['It passed.', 'HCC’s budget book doesn’t give a date or a count.'], sources: [HCC_BOOK] },
      { on: '2025-06-18', title: 'Change the name to Houston City College', about: 'The board picked the new name after a study. It had been Houston Community College.', yes: 6, no: 3, note: 'This count is from ABC13. It doesn’t say who voted which way.', sources: [s('ABC13, June 2025', 'https://abc13.com/post/hcc-name-change-houston-community-colleges-board-trustees-votes-rebrand-school-city-college/16790093/')] },
      { on: '2025-02-05', title: 'Fill the empty District 2 seat', about: 'The board picked Renee Jefferson Patterson. She was on the ballot that November and went to a runoff in December.', uncounted: ['Everyone there voted yes.', 'HCC says the vote was unanimous.'], sources: [s('HCC, Feb. 2025', 'https://acp.hccs.edu/about-hcc/news/articles/renee-jefferson-patterson-joins-hcc-board-representing-district-2.html')] },
    ],
  },
  schools: data.Houston.schools, read: data.Houston.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'HCC has campuses all over the city, and the government counts them as one school. San Jacinto College also has campuses here. It has its own board, and only people in its own district vote for it.', state: 'UTHealth Houston and MD Anderson mostly teach graduate and medical students, so they show few undergraduates.' },
}

// ---- Dallas: Dallas College
const DC = 'https://www.dallascollege.edu', dc = (slug: string) => s('Dallas College', `${DC}/about/trustees/${slug}/`), PICKED = s('Dallas College, Oct. 2026', `${DC}/news/2026/dallas-college-board-of-trustees-swear-in-new-district-appointments/`)
const DC_MIN = (on: string, id: string) => s(`Dallas College board minutes, ${on}`, `https://mediaportal.dallascollege.edu/media/${id}`)
const DC_BOOK = s('Dallas College budget book, 2026–27', `${DC}/media/dallas-college/content-assets/documents/about-dallas-college/financial/reports/approved-budget/Approved-Budget-Book-FY2027_tax-wks.pdf`), DC_PRICE = s('Dallas College cost and tuition', `${DC}/paying-for-college/cost-tuition/`)
const DALLAS: College = {
  name: 'Dallas College', live: 'Dallas County',
  lead: ['You elect the board that runs Dallas College.', 'It sets a property tax and the tuition for all of Dallas County. You vote for one of its seven seats, the one for your district. Three of the seven trustees were picked by the board in October 2026.'],
  board: {
    about: 'The board has seven seats, one for each district in Dallas County. Terms are normally six years.', find: s('See Dallas College’s district maps', `${DC}/about/trustees/election/archives/2022/voting-district-map/`), map: data.Dallas.map,
    trustees: [
      { d: 1, name: 'Dr. Catalina E. Garcia', before: 'Retired anesthesiologist.', since: 'May 2024', ends: 'November 2031', source: dc('catalina-garcia') },
      { d: 2, name: 'Elizabeth “Libby” McCabe', before: 'Lawyer who works on education policy. Picked by the board after Philip Ritter stepped down.', since: 'October 2026', ends: 'November 2027', source: PICKED },
      { d: 3, name: 'Paul Mayer', role: 'Chair', before: 'CEO of the Garland Chamber of Commerce.', since: 'June 2022', ends: 'November 2029', source: dc('paul-mayer') },
      { d: 4, name: 'Maria Yolisma Garcia', before: 'Works in communications and went to Dallas College. Picked by the board after Monica Lira Bravo stepped down.', since: 'October 2026', ends: 'November 2027', source: PICKED },
      { d: 5, name: 'Cliff Boyd', role: 'Vice chair', before: 'Started a business finance company. Former mayor of Duncanville.', since: 'December 2020', ends: 'November 2027', source: dc('cliff-boyd') },
      { d: 6, name: 'Joseph “Joey” Rodriguez', before: 'Former Dallas ISD teacher who trains school boards. Picked by the board to fill an empty seat.', since: 'October 2026', ends: 'November 2027', source: PICKED },
      { d: 7, name: 'Dr. Kesha N. O’Reilly', before: 'Pharmacist. Director at Gilead Sciences, a drug company.', since: 'May 2024', ends: 'November 2031', source: dc('kesha-nicholas-oreilly') },
    ],
    next: ['November 2, 2027', 'for Districts 2, 4, 5 and 6. Districts 2 and 4 are on that ballot because their trustees were picked by the board.'],
    notes: ['The college district is Dallas County. Small parts of the city of Dallas are in other counties, like Collin and Denton, and those aren’t included.', 'The map is traced from the plan the board adopted in December 2021. Lines are simplified, so check the college’s maps if you live near one.'],
    sources: [s('Dallas College, board of trustees', `${DC}/about/trustees/`), s('Dallas College, trustee terms', `${DC}/about/trustees/board-terms/`), s('Dallas College, trustee elections', `${DC}/about/trustees/election/`), s('Dallas College, redistricting', `${DC}/about/legal/redistricting/`)],
  },
  tax: { now: 10.6575, before: 10.6575, about: 'If you own a home in Dallas County, part of your property tax goes to Dallas College, even if you never take a class. The rate is 10.6575 cents per $100, the same as last year.', note: 'The same rate can still mean a bigger bill. The college figured tax on the average homestead would go up $23.79 because values went up.', sources: [s('Dallas College, adopted tax rate', `${DC}/about/financial/notice-of-adopted-tax-rate/`), s('Dallas College, tax hearing notice, 2026', `${DC}/about/financial/notice-of-public-hearing-on-tax-increase-2026/`), DC_BOOK] },
  tuition: {
    about: 'Where you live changes the price a lot.',
    rows: ([['You live in Dallas County', 99], ['You live somewhere else in Texas', 169], ['You live outside Texas', 250]] as [string, number][]).map(([who, hour]) => ({ who, year: 30 * hour, per: `$${hour} a credit hour` })),
    notes: ['Taking the same class a third time can cost $50 more a credit hour.'], sources: [DC_PRICE],
  },
  votes: {
    about: 'This site read the minutes of Dallas College’s regular and special meetings from September 2024 to November 2026 and found a no vote at five of them. The biggest votes are here. The October 2025 minutes aren’t posted.',
    list: [
      { on: '2026-09-08', title: 'Keep the tax rate at 10.6575 cents', about: 'The same rate brings in about $32 million more than last year, because property in the county is worth more.', yes: 5, no: 1, note: 'O’Reilly voted no. The District 6 seat was empty.', sources: [DC_MIN('Sept. 8, 2026', 'x0WynJ'), DC_BOOK] },
      { on: '2026-08-11', title: 'Pass the 2026–27 budget', about: 'A $778 million budget to run the college. Three trustees sat out small parts of it because of conflicts of interest.', yes: 7, no: 0, sources: [DC_BOOK, DC_MIN('Aug. 11, 2026', 'vJ3LLj')] },
      { on: '2025-12-02', title: 'Move trustee elections to November', about: 'Elections were in May of even years. Now they’re in November of odd years. The vote was over what to do with the terms trustees were already serving.', rounds: [{ name: 'First vote', yes: 2, no: 5, note: 'End them about six months early. It failed. Only Bravo and Ritter voted yes.' }, { name: 'Second vote', yes: 5, no: 2, note: 'Make them a year and a half longer. It passed. Bravo and Ritter voted no.' }], sources: [DC_MIN('Dec. 2, 2025', 'XDml20')] },
      { on: '2025-05-06', title: 'Let the chancellor act on Enterprise Ventures', about: 'Dallas College Enterprise Ventures is a separate corporation. The minutes don’t say what it does. In June 2025 the board approved an operating agreement with it, and Garcia voted no.', yes: 4, no: 3, note: 'Flores, Garcia and O’Reilly voted no. Flores said she needed more information and wasn’t against the idea.', sources: [DC_MIN('May 6, 2025', 'V02oqD'), DC_MIN('June 25, 2025', 'OJ1o30')] },
      { on: '2024-09-10', title: 'Raise tuition by $20 a credit hour', about: 'From $79 to $99 for people who live in Dallas County, starting in spring 2025.', yes: 4, no: 2, note: 'Garcia and Ritter voted no. O’Reilly was absent.', sources: [DC_MIN('Sept. 10, 2024', 'MDE6ZJ'), s('Dallas College, tuition change', `${DC}/paying-for-college/cost-tuition/tuition-2025/`)] },
    ],
  },
  schools: data.Dallas.schools, read: data.Dallas.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'Dallas College has seven campuses around the county. The government counts them as one school.', state: 'UT Dallas isn’t in Dallas. It’s next door in Richardson. Schools that only teach graduate students, like UT Southwestern, aren’t in this list.' },
}

// ---- Fort Worth: Tarrant County College
const TCC = 'https://www.tccd.edu', TB = `${TCC}/about/administration/board-of-trustees/`, tcc = s('TCC', `${TB}members-of-the-board/`)
const TCC_MIN = (on: string, file: string) => s(`TCC board minutes, ${on}`, `${TCC}/documents/about/administration/board-of-trustees/archived-minutes/${file}.pdf`)
const TCC_TAX = s('TCC taxpayer information', `${TCC}/about/legal/taxpayer-information/`), TCC_AUG = TCC_MIN('Aug. 20, 2026', '2026/2026-08-20-board-meeting-minutes')
const FORT_WORTH: College = {
  name: 'Tarrant County College', live: 'Tarrant County',
  lead: ['You elect the board that runs Tarrant County College.', 'It sets a property tax and the tuition for all of Tarrant County. You vote for one of its seven seats, the one for your district.'],
  board: {
    about: 'The board has seven seats, one for each district in Tarrant County. Terms are six years.', find: s('See the county’s map of each district', 'https://www.tarrantcountytx.gov/en/elections/interactive-maps/Tarrant-County-College-District-Maps.html'), map: data['Fort Worth'].map,
    trustees: [
      { d: 1, name: 'Teresa Ayala', area: 'Saginaw, Fort Worth’s North Side, downtown, and the Southside west of I-35W.', since: '2015', ends: 'May 2027', source: tcc },
      { d: 2, name: 'Shannon Wood', role: 'Secretary', area: 'Richland Hills, Bedford, Grapevine, Colleyville, Keller, Southlake, Westlake and parts of Hurst and Euless.', since: '2021', ends: 'May 2027', source: tcc },
      { d: 3, name: 'Jeannie Deakyne', role: 'President', area: 'Bedford, Pantego, north and central Arlington, and parts of Euless, Hurst, Fort Worth and Grand Prairie.', since: '2021', ends: 'May 2027', source: tcc },
      { d: 4, name: 'Laura Forkner Pritchett', role: 'Assistant secretary', area: 'Azle, Haslet, Watauga, North Richland Hills, Haltom City, and west Fort Worth north of I-30.', since: '2023', ends: 'May 2029', source: tcc },
      { d: 5, name: 'Leonard Hornsby', role: 'Vice president', area: 'Mansfield and south Arlington.', since: '2021', ends: 'May 2029', source: tcc },
      { d: 6, name: 'Dr. Gwendolyn Morrison', area: 'Forest Hill, Everman, east and southeast Fort Worth, and part of southwest Fort Worth.', since: '1976', ends: 'May 2031', source: tcc },
      { d: 7, name: 'Veronica Chavez Law', area: 'Benbrook, southwest Fort Worth, the TCU area, and west Fort Worth south of I-30.', since: '2025', ends: 'May 2031', source: tcc },
    ],
    next: ['May 2027', 'for Districts 1, 2 and 3.'],
    notes: ['TCC’s page doesn’t say what trustees do for work.', 'The map is drawn from Tarrant County’s voting precinct records. Lines are simplified, so check the county’s maps if you live near one.'],
    sources: [s('TCC, board of trustees', TB), tcc, s('TCC, trustee elections', `${TB}regular-trustee-election/`), s('Tarrant County, precinct records', 'https://mapit.tarrantcounty.com/arcgis/rest/services/Dynamic/VotingSubPrecincts/MapServer')],
  },
  tax: { now: 12, before: 11.228, about: 'If you own a home in Tarrant County, part of your property tax goes to Tarrant County College, even if you never take a class. The rate went up in September 2026, from 11.228 cents to 12 cents per $100.', note: 'TCC figured the average homestead’s bill would go from $404.09 to $409.92. Average values went down, so the bill goes up less than the rate.', sources: [TCC_TAX, TCC_MIN('Sept. 10, 2026', '2026/2026-09-10-special-meeting-ad-valorem-vote-meeting-minutes')] },
  tuition: {
    about: 'Where you live changes the price. Textbooks aren’t included.',
    rows: ([['You live in Tarrant County', 74], ['You live somewhere else in Texas', 136], ['You live outside Texas', 315]] as [string, number][]).map(([who, hour]) => ({ who, year: 30 * hour, per: `$${hour} a credit hour` })),
    notes: ['Some programs cost more.'], sources: [s('TCC tuition and fees', `${TCC}/services/paying-for-college/tuition-and-fees/`)],
  },
  votes: {
    about: 'This site read TCC’s posted minutes from January 2025 to October 2026. Somebody voted no on something at 11 meetings. The biggest votes are here.',
    list: [
      { on: '2026-09-10', title: 'Raise the college property tax', about: 'From 11.228 cents to 12 cents per $100 of property value. Of that, 10.55 cents runs the college and 1.45 cents pays off debt.', yes: 5, no: 1, note: 'Pritchett voted no. Wood wasn’t there.', sources: [TCC_MIN('Sept. 10, 2026', '2026/2026-09-10-special-meeting-ad-valorem-vote-meeting-minutes'), TCC_AUG, s('The Collegian, TCC’s student paper, Sept. 2026', 'https://collegian.tccd.edu/56299/news/board-approves-property-tax-rate-increase/')] },
      { on: '2026-08-20', title: 'Pass the 2026–27 budget', about: 'About $429 million to run the college, up from $415 million.', yes: 6, no: 1, note: 'The minutes don’t say who voted no.', sources: [TCC_AUG, s('TCC proposed budget, 2026–27', `${TCC}/documents/about/legal/taxpayer-information/proposed-budgets-2026.pdf`)] },
      { on: '2026-08-20', title: 'Cancel new student fees', about: 'In February the board approved student fees for 2026–27. This vote took back a new general fee, a lab fee and course fees. It passed in a group with other items.', uncounted: ['Everyone there voted yes.', 'All seven trustees were there.'], sources: [TCC_AUG, TCC_MIN('Feb. 26, 2026', '2026/2026-02-26-board-meeting-minutes')] },
      { on: '2025-06-26', title: 'Lease space for a charter high school', about: 'An agreement with ResponsiveEd to open iSchool High on the Trinity River Campus in downtown Fort Worth.', yes: 6, no: 1, note: 'Pritchett voted no. All seven were there.', sources: [TCC_MIN('June 26, 2025', '2025/2025-06-26%20-board-meeting-minutes')] },
      { on: '2025-02-20', title: 'Change the board’s policy on its own meetings', about: 'Two trustees asked for this. The minutes don’t say what changed.', rounds: [{ name: 'First vote', yes: 3, no: 4, note: 'Take it off the agenda and keep talking. It failed. Ayala, Barr, Deakyne and Hornsby voted no.' }, { name: 'Second vote', yes: 4, no: 3, note: 'Approve the change. It passed. Morrison, Pritchett and Wood voted no.' }], sources: [TCC_MIN('Feb. 20, 2025', '2025/2025-02-20-board-meeting-minutes')] },
    ],
  },
  schools: data['Fort Worth'].schools, read: data['Fort Worth'].read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'TCC has campuses in Fort Worth, Arlington and Hurst. The government counts them as one school.', state: 'UT Arlington isn’t in Fort Worth. It’s next door in Arlington. UNT Health Science Center mostly teaches graduate students, so it shows few undergraduates.' },
}

// ---- El Paso: El Paso Community College
const EP = 'https://www.epcc.edu/Administration/BoardOfTrustees', epcc = (n?: number) => s('EPCC', n ? `${EP}/district-${n}` : EP)
const EP_PACK = (on: string, file: string) => s(`EPCC board packet, ${on}`, `${EP}/BoardAgenda/${file}_Agenda_Regular.pdf`), EP_SEPT = EP_PACK('Sept. 23, 2026', '09-23-26'), EP_2025 = EP_PACK('Feb. 25, 2026, with the August 2025 minutes', '02-25-26')
const EP_RESULTS = s('El Paso Matters, May 2025 results', 'https://elpasomatters.org/2025/05/03/el-paso-election-results-epcc-board-trustees-may-3-2025/'), EP_COUNTY = s('El Paso County, 2026 tax rates', 'https://elpaso.countytaxrates.com/')
const EL_PASO: College = {
  name: 'El Paso Community College', live: 'El Paso County',
  lead: ['You elect the board that runs El Paso Community College.', 'It sets a property tax and the tuition for all of El Paso County. You vote for one of its seven seats, the one for your district.'],
  board: {
    about: 'The board has seven seats, one for each district. Terms are six years.', find: s('See which voting precincts are in each district', `${EP}/Documents/Precincts_2023.pdf`), map: data['El Paso'].map,
    trustees: [
      { d: 1, name: 'John E. Uxer Jr.', before: 'Engineer and teacher. Taught math at EPCC, UTEP and Parkland High School.', area: 'the Westside.', ends: 'May 2029', source: epcc(1) },
      { d: 2, name: 'Brian Haggerty', role: 'Chair', before: 'Justice of the peace.', area: 'the Northeast.', since: '1995', ends: 'May 2027', source: epcc(2) },
      { d: 3, name: 'Belen Robles', before: 'Runs a public relations firm. Worked 41 years in immigration and customs, and was national president of LULAC.', area: 'Central El Paso.', ends: 'May 2027', source: epcc(3) },
      { d: 4, name: 'Jesus Mendez', before: 'Vice president of an investment company.', area: 'Central and South El Paso.', since: '2024', ends: 'May 2031', source: epcc(4) },
      { d: 5, name: 'Dr. Carmen Olivas Graham', role: 'Secretary', before: 'Works for Socorro ISD.', area: 'the East Side.', ends: 'May 2031', source: epcc(5) },
      { d: 6, name: 'Diana Mooy', before: 'Works for Ysleta ISD.', area: 'the Southeast.', since: 'May 2025', ends: 'May 2031', source: EP_RESULTS },
      { d: 7, name: 'Bonnie Soria Najera', role: 'Vice chair', before: 'EPCC’s page doesn’t say what she does for work.', area: 'the Lower Valley.', ends: 'May 2029', source: s('El Paso County Elections', 'https://epcountyvotestx.gov/elected-officials-and-candidate-information/elected-officials/175') },
    ],
    next: ['May 1, 2027', 'for Districts 2 and 3. People can sign up to run from January 13 to February 12, 2027.'],
    notes: ['The map is drawn from the county’s voting precincts and EPCC’s list of which ones are in each district. Lines are simplified, so check the list if you live near one.'],
    sources: [epcc(), s('EPCC, board elections', `${EP}/board-elections`), s('EPCC precincts by district', `${EP}/Documents/Precincts_2023.pdf`), EP_RESULTS],
  },
  tax: { now: 11.0187, before: 10.3563, about: 'If you own a home in El Paso County, part of your property tax goes to El Paso Community College, even if you never take a class. The rate went up in September 2026, from 10.3563 cents to 11.0187 cents per $100.', note: 'EPCC figured the bill on an average home, $239,957, would go from $248.50 to $264.40.', sources: [EP_SEPT, EP_COUNTY] },
  tuition: {
    about: 'Everyone who lives in Texas pays the same price. Textbooks aren’t included.',
    rows: ([['You live in Texas', 136], ['You live outside Texas', 221]] as [string, number][]).map(([who, hour]) => ({ who, year: 30 * hour, per: `$${hour} a credit hour, with a $20 fee counted in` })),
    notes: ['People who live in Doña Ana and Otero counties in New Mexico may be able to pay the Texas price.', 'Repeating a class more than twice costs $60 more a credit hour.'], sources: [s('EPCC, Texas price', 'https://www.epcc.edu/Admissions/Tuition/resident-fees'), s('EPCC, out-of-state price', 'https://www.epcc.edu/Admissions/Tuition/non-resident-fees'), s('EPCC tuition', 'https://www.epcc.edu/Admissions/Tuition')],
  },
  votes: {
    about: 'This site read the EPCC minutes it could find, from January 2025 to June 2026. They’re tucked inside later meeting packets, and some meetings are missing. They don’t give counts. The only no with a name on it is the credit union vote below.',
    list: [
      { on: '2026-09-23', title: 'Raise the college property tax', about: 'From 10.3563 cents to 11.0187 cents per $100 of property value. EPCC expected it to bring in about $6.2 million more.', uncounted: ['It passed.', 'The county lists the new rate. The minutes aren’t posted yet, so there’s no count.'], sources: [EP_SEPT, EP_COUNTY] },
      { on: '2026-08-26', title: 'Pass the 2026–27 budget', about: 'About $172.7 million. EPCC said it’s getting $8 million less from the state and can’t raise tuition because of the governor’s freeze. The budget freezes jobs that have been empty for two years or more.', uncounted: ['It passed.', 'The minutes aren’t posted yet, so there’s no count.'], sources: [EP_PACK('Aug. 26, 2026', '08-26-26'), EP_SEPT] },
      { on: '2026-08-03', title: 'Give employees a 2% raise', about: 'For full-time and part-time employees who qualify. It costs about $2.1 million.', yes: 7, no: 0, note: 'The count is from El Paso Matters. The minutes aren’t posted yet.', sources: [s('El Paso Matters, Aug. 2026', 'https://elpasomatters.org/2026/08/07/el-paso-news-benjamin-alire-saenz-funeral-el-paso-electric-animal-services-tthep-epcc/'), EP_PACK('Aug. 26, 2026', '08-26-26')] },
      { on: '2026-03-30', title: 'Put a credit union on campus', about: 'A deal with evolve Federal Credit Union for a branch in the student services building at Valle Verde.', uncounted: ['It passed. Graham voted no.', 'Haggerty wasn’t there for the vote. The minutes don’t count the rest.'], sources: [EP_PACK('May 27, 2026, with the March minutes', '05-27-26')] },
      { on: '2025-08-27', title: 'Set the 2025–26 budget and tax rate', about: 'A budget of about $173.9 million and a tax rate of 10.3563 cents per $100. One vote covered both.', uncounted: ['It passed.', 'The minutes don’t give a count or name a no vote.'], sources: [EP_2025] },
    ],
  },
  schools: data['El Paso'].schools, read: data['El Paso'].read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'EPCC has campuses all over the county. The government counts them as one school.', state: 'Texas Tech Health El Paso trains doctors, nurses and dentists, so it shows few undergraduates.', business: 'The government lists Western Technical College’s two campuses apart.' },
}

// ---- Corpus Christi: Del Mar College
const DMC = 'https://delmar.edu', DMB = `${DMC}/regents-and-community/board-of-regents/`, dmc = (x: string) => s('Del Mar College', `${DMB}${x}.html`)
const DMC_MIN = (on: string, file: string) => s(`Del Mar minutes, ${on}`, `${DMB}_resources/minutes/${file}.pdf`), DMC_FEB26 = DMC_MIN('Feb. 3, 2026', 'regular-meeting-minutes-2-3-26')
const DMC_NOTICE = s('Del Mar, notice of the approved tax rate, 2026', `${DMC}/public-notices/_resources/notice-of-budget-and-tax-rate-approval-2026-2027-acc.pdf`), DMC_TAX = s('Del Mar, notice of the proposed rate, 2026', `${DMC}/public-notices/_resources/public-notice-on-tax-rate-2027-nctac.pdf`)
const DMC_2026 = s('Del Mar, regents sworn in, Dec. 2026', 'https://vikingnews.delmar.edu/del-mar-college-re-elected-regents-adame-scott-and-turner-sworn-in-today-prior-to-board-of-regents-regular-meeting/')
const CORPUS: College = {
  name: 'Del Mar College', live: 'the Del Mar College district',
  lead: ['You elect the board that runs Del Mar College.', 'It sets a property tax and the tuition for Corpus Christi and some areas around it. You vote for five of its nine seats: the one for your district and the four that everybody votes on.'],
  board: {
    about: 'The board members are called regents. Five have districts. Four are at large, which means everybody in the college district votes on them. Terms are six years.', find: s('See Del Mar’s map of each district', `${DMC}/offices/risk/election-information.html`), map: data['Corpus Christi'].map,
    trustees: [
      { d: 1, name: 'Rudy Garza Jr.', role: 'Secretary', before: 'Retired logistics manager. On the Corpus Christi city council for four terms.', since: '2020', ends: 'November 2030', source: dmc('garza') },
      { d: 2, name: 'David Loeb', role: 'Second vice chair', before: 'Owns a property company. Used to be on the Corpus Christi city council.', since: '2022', ends: 'November 2028', source: dmc('loeb') },
      { d: 3, name: 'William “Bill” J. Kelly', before: 'Lawyer who handles family cases. On the city council from 2001 to 2009.', since: '2021', ends: 'November 2030', source: dmc('kelly') },
      { d: 4, name: 'Dr. Laurie Turner', before: 'Works for Gregory-Portland ISD.', since: '2020', ends: 'November 2032', source: dmc('turner') },
      { d: 5, name: 'Carl E. Crull', before: 'Engineer who owns his own firm. Used to be an assistant city manager for Corpus Christi.', since: '2022', ends: 'November 2028', source: dmc('crull') },
      { d: 6, seat: 'At large', name: 'Carol A. Scott', role: 'Chair', before: 'Public relations consultant. Used to be on the Corpus Christi ISD board.', since: '2014', ends: 'November 2032', source: dmc('scott') },
      { d: 7, seat: 'At large', name: 'Dr. Nicholas L. Adame', role: 'First vice chair', before: 'Chiropractor.', since: '2008', ends: 'November 2032', source: dmc('adame') },
      { d: 8, seat: 'At large', name: 'Libby Averyt', before: 'Retired head of United Way of the Coastal Bend. Used to run the Caller-Times.', since: '2019', ends: 'November 2028', source: dmc('averyt') },
      { d: 9, seat: 'At large', name: 'Dr. Anantha Babbili', before: 'Retired provost of Texas A&M University–Corpus Christi.', since: '2023', ends: 'November 2030', source: dmc('babbili') },
    ],
    next: ['November 2028', 'for Districts 2 and 5 and one at-large seat.'],
    notes: ['The college district takes in the Corpus Christi, Calallen, Flour Bluff, Tuloso-Midway and West Oso school districts, plus a small piece of San Patricio County.', 'Scott, Adame and Turner were re-elected in November 2026. Del Mar’s announcement names two different people as second vice chair. This page goes by the board’s own page, which says Loeb.', 'The map is traced from Del Mar’s 2022 district maps. A lot of District 4 is water. Lines are simplified, so check the college’s maps if you live near one.'],
    sources: [s('Del Mar, board of regents', `${DMB}index.html`), DMC_2026, s('Del Mar, district maps', `${DMC}/offices/risk/election-information.html`)],
  },
  tax: { now: 27.5903, before: 27.5903, about: 'If you own a home in the Del Mar College district, part of your property tax goes to the college, even if you never take a class. The rate Del Mar proposed for 2026 is 27.5903 cents per $100, the same as last year.', note: 'The college’s notice says the board approved a rate on August 25, 2026, but doesn’t print it, and the minutes aren’t posted yet. Del Mar figured the average homestead’s bill would go from $717.27 to $732.49, because values went up.', sources: [DMC_TAX, DMC_NOTICE, DMC_MIN('Aug. 26, 2025', 'final-called-bor-mtg-minutes-12-30pm-8-26-2025')] },
  tuition: {
    about: 'Where you live changes the price. Textbooks aren’t included.',
    rows: ([['You live in the Del Mar College district', 1750], ['You live somewhere else in Texas', 2500], ['You live outside Texas', 3055]] as [string, number][]).map(([who, semester]) => ({ who, year: 2 * semester, per: `${semester.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })} a semester for 15 credit hours` })),
    notes: ['These are spring 2027 prices. The board kept the price the same for all of 2026–27.', 'Labs and some classes cost extra.'], sources: [s('Del Mar tuition and fees', `${DMC}/becoming-a-viking/afford/tuition-and-costs/index.html`), DMC_FEB26],
  },
  votes: {
    about: 'This site read Del Mar’s posted minutes from March 2024 to October 2026. Somebody voted no on something at five meetings. The biggest votes are here.',
    list: [
      { on: '2026-10-06', title: 'Borrow up to $46 million to fix buildings', about: 'To renovate the fine arts building, the early learning center, the Barth learning center and the public safety building. It gets paid back through 2046 with property tax and other college money.', yes: 7, no: 0, note: 'Kelly and Turner weren’t there.', sources: [DMC_MIN('Oct. 6, 2026', 'reg-bor-mtg-minutes-10-6-26-final')] },
      { on: '2026-08-25', title: 'Set the 2026–27 tax rate', about: 'The college’s notice says the rate brings in more for running the college than last year’s did.', uncounted: ['It passed.', 'The minutes aren’t posted yet, so there’s no count.'], sources: [DMC_NOTICE, DMC_TAX] },
      { on: '2026-02-03', title: 'Turn down a tax deal for the London area', about: 'The city wanted a special tax zone southwest of town, called TIRZ 7. It asked the college to put in up to $6 million of the new tax money from that area over 10 years. A yes vote here was a vote to say no to the city.', yes: 7, no: 2, note: 'Scott and Adame voted no.', sources: [DMC_FEB26] },
      { on: '2026-02-03', title: 'Keep tuition the same for 2026–27', about: 'No increase in tuition or basic charges.', yes: 9, no: 0, sources: [DMC_FEB26] },
      { on: '2025-02-04', title: 'Freeze tuition for two years', about: 'Del Mar’s policy raises tuition at least $1 a credit hour each year. In November 2024 the governor told public colleges not to raise it for two years.', rounds: [{ name: 'First vote', yes: 6, no: 3, note: 'Freeze it for 2025–26 and 2026–27. It passed. Averyt, Babbili and Loeb voted no.' }, { name: 'Second vote', yes: 4, no: 5, note: 'Freeze it for 2025–26 only. It failed. Scott, Crull, Kelly, Garza and Turner voted no.' }], sources: [DMC_MIN('Feb. 4, 2025', 'final-2-4-2025-reg-bd-mtg-minutes')] },
      { on: '2024-08-27', title: 'Pass the 2024–25 budget and tax rate', about: 'Two votes that came out the same way. The rate was 26.174 cents per $100.', yes: 5, no: 2, note: 'Garza and Kelly voted no. Averyt and Turner weren’t there. The minutes call it unanimous, but they list two no votes.', sources: [DMC_MIN('Aug. 27, 2024', 'called-meeting-august-27-2024')] },
      { on: '2024-04-16', title: 'Join a tax deal for Barisi Village', about: 'Another special tax zone, called TIRZ 6. The college puts in up to $7 million of the new tax money from the development over 10 years.', yes: 7, no: 1, note: 'Loeb voted no.', sources: [DMC_MIN('April 16, 2024', 'regular-board-minutes-4-16-24')] },
    ],
  },
  schools: data['Corpus Christi'].schools, read: data['Corpus Christi'].read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'Del Mar has more than one campus in Corpus Christi. The government counts them as one school.' },
}

// ---- Laredo: Laredo College
const LC = 'https://www.laredo.edu/about', LCB = `${LC}/administration/board-of-trustees/`, lc = s('Laredo College', `${LCB}index.html`)
const LC_MIN = (on: string, file: string) => s(`Laredo College minutes, ${on}`, `${LCB}_files/${file}.pdf`), LC_AUG = LC_MIN('Aug. 20, 2026', '2026/Agendas/Minutes%20-%20August%2020,%2020261'), LC_OCT = LC_MIN('Oct. 12, 2026', '2026/Minutes/Minutes%20-%20October%2012,%202026')
const LC_COUNT = s('Laredo College, certified count, Nov. 2026', `${LC}/board-elections/2026-Certified-Elections-Results-for-Website.pdf`), LC_RUNOFF = s('KGNS, runoff count, Dec. 2026', 'https://www.kgns.tv/2026/12/13/final-unofficial-results-show-trevino-ahead-laredo-mayoral-runoff/')
const LAREDO: College = {
  name: 'Laredo College', live: 'Laredo',
  lead: ['You elect the board that runs Laredo College.', 'It sets a property tax and the tuition. Every voter in Laredo votes on all nine seats.'],
  board: {
    about: 'The board has nine seats, and there are no districts. The seats are called positions. Terms are six years.', unit: 'Position',
    trustees: [
      { d: 1, name: 'Erica Benavides Garcia', before: 'This term started in 2022.', ends: 'November 2028', source: lc },
      { d: 2, name: 'Cindy Liendo', role: 'Parliamentarian', before: 'This term started in 2022.', ends: 'November 2028', source: lc },
      { d: 3, name: 'Luis “Louie” Mendoza III', before: 'The board picked him to finish Mercurio Martinez Jr.’s term.', since: 'October 2026', ends: 'November 2028', source: LC_OCT },
      { d: 4, name: 'Adriana Alexander', before: 'Elected in November 2024.', since: 'December 2024', ends: 'November 2030', source: lc },
      { d: 5, name: 'Lizzy Newsome', before: 'Elected in November 2024.', since: 'December 2024', ends: 'November 2030', source: lc },
      { d: 6, name: 'Esteban Rangel', role: 'President', before: 'This term started in 2024.', ends: 'November 2030', source: lc },
      { d: 7, name: 'JD Delgado', before: 'Elected in November 2026 with 54% of the vote. He was also on the board until 2024.', ends: 'November 2032', source: LC_COUNT },
      { d: 8, name: 'Andy Garcia', before: 'Elected in November 2026 with 52% of the vote.', ends: 'November 2032', source: LC_COUNT },
      { d: 9, name: 'Ernestina “Tita” C. Vela', role: 'Vice president', before: 'Won a runoff on December 12, 2026. The unofficial count was 10,754 to 8,146.', ends: 'November 2032', source: LC_RUNOFF },
    ],
    next: ['November 2028', 'for Positions 1, 2 and 3.'],
    notes: ['The college’s page doesn’t say what trustees do for work. It also still shows Vela’s old term.'],
    sources: [s('Laredo College, board of trustees', `${LCB}index.html`), LC_COUNT, LC_RUNOFF, s('Laredo College, state budget request', `${LC}/administration/administration-and-finance/accounting1/lar-reports1/LC_LAR_FY24-25.pdf`)],
  },
  tax: { now: 22.5913, before: 22.9249, about: 'If you own a home in Laredo, part of your property tax goes to Laredo College, even if you never take a class. The rate went down in August 2026, from 22.9249 cents to 22.5913 cents per $100.', note: 'The new rate is meant to bring in about the same money from the same properties as last year. If your home’s value went up, your bill can still go up.', sources: [LC_AUG, LC_MIN('Aug. 20, 2025', '2025/Minutes/Minutes%20-%20August%2020,%202025')] },
  tuition: {
    about: 'Where you live changes the price. Textbooks aren’t included.',
    rows: ([['You live in Laredo', 2040], ['You live somewhere else in Texas', 2790], ['You live outside Texas', 3570]] as [string, number][]).map(([who, semester]) => ({ who, year: 2 * semester, per: `${semester.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })} a semester for 15 credit hours` })),
    notes: ['Most of that is fees. For someone who lives in Laredo, tuition is $750 of the $2,040.', 'Online classes cost $20 more a credit hour.'], sources: [s('Laredo College tuition and fees', 'https://catalog.laredo.edu/tuition-fees/schedule/')],
  },
  votes: {
    about: 'This site read Laredo College’s posted minutes from January 2024 to October 2026. Somebody voted no on something at 10 meetings or more. The minutes don’t always give a count. The biggest votes are here.',
    list: [
      { on: '2026-10-12', title: 'Fill an empty seat on the board', about: 'Mercurio Martinez Jr. resigned in September after 28 years. The board picked Louie Mendoza for the rest of his term, to 2028.', rounds: [{ name: 'First vote', yes: 7, no: 1, note: 'How to score the people who applied. Newsome voted no.' }, { name: 'Second vote', yes: 7, no: 0, note: 'Pick Mendoza. The minutes don’t say how Newsome voted.' }], sources: [LC_OCT] },
      { on: '2026-08-22', title: 'Change the board’s own rules', about: 'The board talked with its lawyers in private, then voted on a numbered list. The minutes don’t say what most of the changes do.', uncounted: ['It passed. Newsome voted no on two parts.', 'The minutes don’t give a count. Martinez and Alexander weren’t there.'], sources: [LC_MIN('Aug. 22, 2026', '2026/Agendas/Minutes%20-%20August%2022,%202026')] },
      { on: '2026-08-20', title: 'Lower the college property tax rate', about: 'From 22.9249 cents to 22.5913 cents per $100 of property value.', yes: 8, no: 0, note: 'Alexander wasn’t there.', sources: [LC_AUG] },
      { on: '2026-08-20', title: 'Keep the $50-an-hour student fee', about: 'Students pay it on every credit hour. Most of it, about $4.5 million, pays back money the college borrowed for buildings.', yes: 8, no: 0, note: 'Alexander wasn’t there.', sources: [LC_AUG] },
      { on: '2025-09-25', title: 'Keep the faculty council', about: 'State law now has rules for groups that speak for professors. This vote kept Laredo College’s and set its rules.', uncounted: ['It passed. Newsome voted no.', 'The minutes don’t give a count.'], sources: [LC_MIN('Sept. 25, 2025', '2025/Minutes/Minutes%20-%20September%2025,%202025')] },
    ],
  },
  schools: data.Laredo.schools, read: data.Laredo.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { community: 'Laredo College has two campuses. The government counts them as one school.', state: 'The $336 cost for Texas A&M International is what the government lists. It’s an average after grants and scholarships, so some students pay more.' },
}

// ---- Midland: Midland College
const MC = 'https://www.midland.edu/about', mcp = (on: string, file: string, p: number) => s(`Midland College minutes, ${on}, PDF page ${p}`, `${MC}/media/documents/board-agendas/2026/${file}.pdf#page=${p}`)
const mc = s('Midland College', `${MC}/guidance-vision/board-trustees.php`), MC_2024 = s('Midland College, 2024 election', `${MC}/media/documents/board-agendas/2024/2024-order-of-cancellation.pdf`), MC_2026 = s('Midland College, 2026 election', `${MC}/media/documents/notice-cancelled-election-2026.pdf`)
const PERMIAN_PRESS = s('Permian Press, March 2026', 'https://www.permianpress.com/college-trustees-35m-oil-gas-deal/'), SIX_YEARS = s('Texas Education Code, college trustees', 'https://statutes.capitol.texas.gov/Docs/ED/htm/ED.130.htm')
const MIDLAND: College = {
  name: 'Midland College', live: 'Midland County',
  lead: ['You elect the board that runs Midland College.', 'It sets a property tax and the tuition. Every voter in the college district votes on all nine seats.'],
  board: {
    about: 'The board has nine seats, and there are no districts. The seats are called places. Terms are six years.',
    trustees: [
      { d: 1, name: 'Steven “Steve” Kiser', role: 'Chair', before: 'This seat wasn’t on the ballot in 2024 or 2026.', ends: 'November 2028', source: mc },
      { d: 2, name: 'Linda J. Cowden', before: 'This seat wasn’t on the ballot in 2024 or 2026.', ends: 'November 2028', source: mc },
      { d: 3, name: 'Jacobe Kendrick', before: 'Real estate broker and Air Force veteran. The board picked him to finish Larry Lawrence’s term, and nobody ran against him in 2026.', since: 'March 2026', ends: 'November 2028', source: s('Midland College, March 2026', 'https://www.midland.edu/news/march-2026/jacobe-kendrick.php') },
      { d: 4, name: 'Mike Oestmann', before: 'Nobody ran against him in 2024.', since: 'December 2024', ends: 'November 2030', source: MC_2024 },
      { d: 5, name: 'Christine Foreman', before: 'Nobody ran against her in 2024.', since: 'December 2024', ends: 'November 2030', source: MC_2024 },
      { d: 6, name: 'Charlene R. McBride', role: 'Vice chair', before: 'Nobody ran against her in 2024.', ends: 'November 2030', source: MC_2024 },
      { d: 7, name: 'Adrian Carrasco', role: 'Secretary', before: 'Nobody ran against him in 2026.', since: '2022', ends: 'November 2032', source: MC_2026 },
      { d: 8, name: 'Scott Lynch', before: 'Nobody ran against him in 2026.', ends: 'November 2032', source: MC_2026 },
      { d: 9, name: 'Kelsie Rasure', before: 'Real estate broker. Nobody ran against her in 2026. The college’s page still lists Scott Kidwell, who had this seat before.', ends: 'November 2032', source: MC_2026 },
    ],
    next: ['November 2028', 'for Places 1, 2 and 3. If only one person files for a seat, there’s no vote. That happened with every seat in 2024 and 2026.'],
    notes: ['The college’s page doesn’t say when terms end. This page worked it out from which seats were on the ballot in 2024 and 2026.', 'The board picked officers on December 15, 2026, and those minutes aren’t posted yet. The chair, vice chair and secretary here may have changed.'],
    sources: [s('Midland College, board of trustees', `${MC}/guidance-vision/board-trustees.php`), MC_2024, MC_2026, SIX_YEARS, PERMIAN_PRESS],
  },
  tax: { now: 9.8102, before: 8.2, about: 'If you own a home in Midland, part of your property tax goes to Midland College, even if you never take a class. The rate went up in September 2026, from 8.2 cents to 9.8102 cents per $100.', note: 'The new rate is meant to bring in about the same money from the same properties as last year. If your home’s value didn’t go down, your bill still goes up.', sources: [mcp('Sept. 15, 2026', '10-20-bot-packet', 4), s('Midland College packet, Aug. 18, 2026, PDF page 2', `${MC}/media/documents/board-agendas/2026/8-18-bot-packet.pdf#page=2`)] },
  tuition: {
    about: 'Where you live changes the price. Textbooks aren’t included.',
    rows: ([['You live in Midland County', 1590], ['You live somewhere else in Texas', 2460], ['You live outside Texas', 3090]] as [string, number][]).map(semesters),
    notes: ['Labs cost extra.'], sources: [s('Midland College tuition and fees, 2026–27', 'https://catalog.midland.edu/content.php?catoid=21&navoid=4608')],
  },
  votes: {
    about: 'This site read Midland College’s minutes from August 2025 to November 2026. They’re printed in the packet for the next meeting. Nobody voted no in any of them. The biggest votes are here.',
    list: [
      { on: '2026-11-17', title: 'Buy the Boneyard from Midland ISD', about: 'The Boneyard is property the school district owned. The price is $10.74 million.', yes: 8, no: 0, sources: [mcp('Nov. 17, 2026', '12-15-26-packet', 4)] },
      { on: '2026-09-15', title: 'Raise the college property tax rate', about: 'From 8.2 cents to 9.8102 cents per $100 of property value. None of it pays off debt.', yes: 9, no: 0, sources: [mcp('Sept. 15, 2026', '10-20-bot-packet', 4)] },
      { on: '2026-08-18', title: 'Pass the 2026–27 budget', about: 'It gives employees a 5% raise. The minutes don’t give the total.', uncounted: MC_ALL, sources: [mcp('Aug. 18, 2026', '9-15-board-packet', 4)] },
      { on: '2026-06-23', title: 'Hire an architect for a new job training complex', about: 'Gensler is designing the Applied Technology complex. Building it is expected to cost $47.4 million to $53.7 million, and the college plans to use its oil and gas money.', uncounted: MC_ALL, sources: [mcp('June 23, 2026', '8-18-bot-packet', 6)] },
      { on: '2026-03-17', when: 'March 2 and 17, 2026', title: 'Lease college land for oil and gas', about: 'The company is Midland-Petro D.C. It agreed to pay the college at least $35 million up front.', uncounted: MC_ALL, sources: [mcp('March 17, 2026', '4-21-packet', 8), PERMIAN_PRESS] },
      { on: '2026-03-17', title: 'Keep tuition the same for 2026–27', about: 'The board also approved lab fees and raised dorm prices that night.', uncounted: MC_ALL, sources: [mcp('March 17, 2026', '4-21-packet', 8)] },
      { on: '2025-05-03', when: 'On the ballot May 3, 2025', title: 'Ask voters for $450 million', about: 'It was a bond for college buildings, paid back with property taxes. Voters turned it down. The count is unofficial.', uncounted: ['The board put it on the ballot.', 'The minutes from that meeting aren’t posted, so there’s no count.'], public: { on: '2025-05-03', yes: 3809, no: 7284 }, sources: [s('Marfa Public Radio, May 2025', 'https://www.marfapublicradio.org/news/2025-05-05/may-2025-local-election-results-in-west-texas')] },
    ],
  },
  schools: data.Midland.schools, read: data.Midland.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: { state: 'UT Permian Basin isn’t in Midland. It’s next door in Odessa, with a smaller campus here.' },
}

// ---- Odessa: Odessa College
const OC = 'https://www.odessa.edu/about', oc = s('Odessa College', `${OC}/board-of-trustees.html`), OC_MAP = s('Odessa College district map', `${OC}/_files/board-of-trustees/20220622-Board-of-Trustees-Placement-Map.pdf`)
const OC_HALVES = s('Odessa College, map of Places 8 and 9', `${OC}/_files/board-of-trustees/board-meetings/2022/1/Board-Packet-5-24-2022.pdf#page=24`), OC_TAX = s('Odessa College tax notice, Sept. 2026', `${OC}/_files/board-of-trustees/board-meetings/2026/2026-Notice-of-Public-Hearing-on-Tax-Increase-2.pdf`)
const OC_BOOK = s('Odessa College meeting agendas', 'https://meetings.boardbook.org/Public/Organization/2234'), OC_BONDS = s('Odessa American, July 2025', 'https://www.oaoa.com/local-news/oc-board-votes-to-issue-bonds-after-voters-turn-it-down-twice/')
const ODESSA: College = {
  name: 'Odessa College', live: 'Ector County',
  lead: ['You elect the board that runs Odessa College.', 'It sets a property tax and the tuition for all of Ector County. You vote for two of its nine seats.'],
  board: {
    about: 'The board has nine seats, called places. Places 1 to 7 each cover a district. Places 8 and 9 each cover about half of the county’s people. You vote for one of each. Terms are six years.', unit: 'Place', wide: 'These two split the county', map: data.Odessa.map,
    trustees: [
      { d: 1, name: 'Lennerd Byrd', before: 'Took over from Bruce Shearer. The board had filling this seat on its agenda on October 27, 2026.', ends: 'May 2029', source: oc },
      { d: 2, name: 'Hortencia Del Bosque', before: 'Nobody ran against her in 2023.', ends: 'May 2029', source: oc },
      { d: 3, name: 'Trudy Lewis', role: 'Secretary', before: 'Nobody ran against her in 2025.', ends: 'May 2031', source: oc },
      { d: 4, name: 'Randy Wilson', before: 'This seat is on the ballot in May 2027.', ends: 'May 2027', source: oc },
      { d: 5, name: 'Tom Byford', before: 'This seat is on the ballot in May 2027.', ends: 'May 2027', source: oc },
      { d: 6, name: 'Montie Garner', before: 'Nobody ran against her in 2025.', ends: 'May 2031', source: oc },
      { d: 7, name: 'Gary S. Johnson', role: 'Chair', before: 'This seat is on the ballot in May 2027.', ends: 'May 2027', source: oc },
      { d: 8, seat: 'Place 8', name: 'Dr. Tara Deaver', role: 'Vice chair', before: 'Podiatrist. Her half is the south side of the county, including Pleasant Farms.', ends: 'May 2029', source: oc },
      { d: 9, seat: 'Place 9', name: 'Laci Harris', before: 'Her half is the north and west sides of the county, including Goldsmith and Gardendale.', ends: 'May 2031', source: oc },
    ],
    next: ['May 2027', 'for Places 4, 5 and 7. People can sign up to run from January 13 to February 12. The college’s notice says 2026, which looks like a typo, since it’s from December 2026.'],
    notes: ['The map is traced from the college’s 2022 map. It’s cut off at the edges, and Places 1, 2 and 5 keep going to the county line. Lines are simplified, so check the college’s map if you live near one.', 'The college’s page doesn’t say what most trustees do for work.'],
    sources: [s('Odessa College, board of trustees', `${OC}/board-of-trustees.html`), OC_MAP, OC_HALVES, OC_BOOK, s('Odessa College, 2027 filing notice', `${OC}/_files/board-of-trustees/Notice-of-Deadline-to-File-an-Application-12-14-26.pdf`)],
  },
  tax: { now: 17.6859, before: 17.6887, proposed: true, about: 'If you own a home in Ector County, part of your property tax goes to Odessa College, even if you never take a class. The board proposed 17.6859 cents per $100 for 2026, almost the same as last year’s 17.6887 cents.', note: 'This is the proposed rate. The board had the final vote on its September 29, 2026 agenda, but the minutes don’t say what happened. Home values went up, so the college figured the bill on an average home would go from $328.68 to $347.23.', sources: [OC_TAX, OC_BOOK] },
  tuition: {
    about: 'Where you live changes the price. Textbooks aren’t included.',
    rows: ([['You live in Ector County', 1680], ['You live somewhere else in Texas', 2520], ['You live outside Texas', 3135]] as [string, number][]).map(semesters),
    notes: ['Some programs cost $5 to $30 more a credit hour.', 'Odessa College has a scholarship called First Class Free that covers your first 3 credit hours.'], sources: [s('Odessa College tuition and fees, 2026–27', 'https://www.odessa.edu/enrollment-aid/tuition-fees/index.html')],
  },
  votes: {
    about: 'Odessa College’s posted minutes list what the board talked about, but not how anybody voted. So these votes come from a tax notice and news reports, and there are only a few. That doesn’t mean nobody voted no on something else.',
    list: [
      { on: '2026-08-25', when: 'On the agenda Aug. 25, 2026', title: 'Propose the 2026 property tax rate', about: 'It’s 17.6859 cents per $100 of property value. That brings in about 5% more money than last year, mostly because property values went up.', yes: 7, no: 0, note: 'Harris was absent. The notice doesn’t list anybody for Place 1.', sources: [OC_TAX, OC_BOOK] },
      { on: '2025-07-10', title: 'Borrow $15 million for campus buildings', about: 'It pays to fix up the old Health Sciences Building for two high schools on campus, tear down Deaderick Hall and build a loop road. The college pays it back mostly with tuition and fees, not property taxes, so it didn’t need an election.', uncounted: ['Everyone there voted yes.', 'This is from the Odessa American. The minutes don’t give a count.'], sources: [OC_BONDS] },
      { on: '2025-02-14', title: 'Ask voters for $325 million', about: 'The bond was for new buildings and repairs, paid back with property taxes. Voters had turned down $355 million in November 2024, 20,542 to 19,137. Both counts are unofficial.', uncounted: ['Everyone there voted yes.', 'This is from the Odessa American. The minutes don’t give a count.'], public: { on: '2025-05-03', yes: 1883, no: 3869 }, sources: [s('Odessa American, Feb. 2025', 'https://www.yahoo.com/news/oc-board-calls-may-bond-010400785.html'), OC_BONDS] },
    ],
  },
  schools: data.Odessa.schools, read: data.Odessa.read,
  who: 'You elect the board, and the college is paid for partly with your property tax.',
  kinds: {},
}

// ---- Lubbock: South Plains College, which most people in Lubbock don’t vote on or pay a tax to
const SPC = 'https://www.southplainscollege.edu/about/board_of_regents/', spc = s('South Plains College', `${SPC}boardofregents.php`), SPC_MIN = (on: string, file: string) => s(`South Plains College minutes, ${on}`, `${SPC}${file}.pdf`)
const LUBBOCK: College = {
  name: 'South Plains College', live: 'Lubbock', away: 'Levelland',
  lead: ['If you live in Lubbock, you don’t vote on this board or pay its tax.', 'South Plains College is based in Levelland, but it has campuses in Lubbock. Only voters in Hockley County and the Whiteface school district pick its board. People in Lubbock pay higher tuition instead.'],
  board: {
    about: 'The board has seven seats, and there are no districts. The members are called regents, and the seats are called positions. Terms are six years.', unit: 'Position',
    trustees: [
      { d: 1, name: 'Jim Mara', before: 'Retired manager of the United Supermarkets in Levelland.', since: 'November 2020', ends: 'May 2032', source: spc },
      { d: 2, name: 'Pete Stracener', before: 'Taught welding at the college and led its industrial technology department. The board picked him to fill an empty seat.', since: 'April 2025', ends: 'May 2032', source: spc },
      { d: 3, name: 'Mike Box', role: 'Chair', before: 'Funeral director and retired banker.', since: 'May 1986', ends: 'May 2028', source: spc },
      { d: 4, name: 'Ronny Alexander', role: 'Vice chair', before: 'Owns Ag Products, a farm supply business in Levelland.', since: 'May 2012', ends: 'May 2028', source: spc },
      { d: 5, name: 'Chris Edens', before: 'Works in gift and estate planning for Hillsdale College.', since: 'June 2021', ends: 'May 2030', source: spc },
      { d: 6, name: 'Joe Tubb', before: 'Retired coach who ran the college’s athletics.', since: 'November 2020', ends: 'May 2030', source: spc },
      { d: 7, name: 'Richard Ellis', role: 'Secretary', before: 'Investor who started out as an accountant and ran a trucking company.', since: 'May 2018', ends: 'May 2030', source: spc },
    ],
    next: ['May 2028', 'for Positions 3 and 4. People in Lubbock can’t vote in it. In May 2026, nobody ran against Mara or Stracener, so there was no vote.'],
    notes: [], sources: [s('South Plains College, board of regents', `${SPC}boardofregents.php`), SPC_MIN('April 10, 2025', 'BoardMinutes250410')],
  },
  tax: { now: 37.1082, before: 33.3677, about: 'South Plains College has a property tax, but only in Hockley County and the Whiteface school district. If your home is in Lubbock, you don’t pay it. The rate there went up in August 2026, from 33.3677 cents to 37.1082 cents per $100.', note: 'County and school taxes are separate.', sources: [SPC_MIN('Aug. 24, 2026', 'SpecialMtg-August2426'), s('South Plains College, 2025 tax rate', `${SPC}Resolution-to-Adopt-Tax-Rate-2025.pdf`)] },
  tuition: {
    about: 'The price depends on where you live and which campus you use. Textbooks aren’t included.',
    rows: ([['You live in Lubbock and go to a Lubbock campus', 3268], ['You live in Lubbock and go to Levelland', 2663], ['You live in Hockley County and go to a Lubbock campus', 1993], ['You live outside Texas and go to a Lubbock campus', 3508]] as [string, number][]).map(semesters),
    notes: ['Lubbock campuses cost more because one of the fees is $100 a credit hour there and $58 in Levelland.', 'Online classes cost $40 more a credit hour.'], sources: [s('South Plains College cost chart', 'https://www.southplainscollege.edu/tuition-chart-27.png'), s('South Plains College tuition and residency rules', 'https://www.southplainscollege.edu/admission-aid/paying-for-school/tuitionfees.php')],
  },
  votes: {
    about: 'This site read the minutes the college posted from November 2023 to October 2026 and picked the biggest votes, starting with the ones that affect Lubbock. Somebody voted no at two of those meetings, and both are here.',
    list: [
      { on: '2025-11-13', title: 'Make room for more welders in Lubbock', about: 'The Lubbock Career and Technical Center goes from 16 welding bays to 48, and its heating and air conditioning program gets more space. The city’s economic development group, LEDA, is helping in 2026 and 2027.', uncounted: SPC_ALL, sources: [SPC_MIN('Nov. 13, 2025', 'Minutes-Nov1325')] },
      { on: '2025-06-12', title: 'Offer more college classes at two high schools', about: 'Students at Lubbock-Cooper High and Liberty High can earn at least half of an associate degree there.', uncounted: SPC_ALL, sources: [SPC_MIN('June 12, 2025', 'Regular-Mtg-June-12')] },
      { on: '2026-05-07', title: 'Fix the parking lots at two Lubbock campuses', about: 'They’re at the Career and Technical Center and the Downtown Center. The minutes don’t give the cost.', uncounted: SPC_ALL, sources: [SPC_MIN('May 7, 2026', 'RegMtgMinutes-May72026')] },
      { on: '2026-08-24', title: 'Pass the 2026–27 budget and raise the tax rate', about: 'The budget is about $73 million, almost the same as last year. The tax rate went from 33.3677 cents to 37.1082 cents per $100, in Hockley County and the Whiteface school district only. These were two votes.', yes: 7, no: 0, note: 'Both votes came out the same.', sources: [SPC_MIN('Aug. 24, 2026', 'SpecialMtg-August2426'), s('South Plains College budget, 2026–27', 'https://www.southplainscollege.edu/newsroom/Final-Budget-2027.pdf')] },
      { on: '2026-02-12', when: 'Oct. 9, 2025 and Feb. 12, 2026', title: 'Close the Plainview Center, then keep it open', about: 'It was losing money, so the board voted to close it by August 2026 unless something changed. Four months later, the board made a deal with Plainview ISD.', uncounted: SPC_ALL, sources: [SPC_MIN('Oct. 9, 2025', 'BoardMinutes100925'), SPC_MIN('Feb. 12, 2026', 'RegMtgMinutes-Feb1226')] },
      { on: '2024-09-12', title: 'Pick somebody for an empty seat', about: 'Dr. Ty Gregory resigned in August 2024. This vote was to have the board choose the next person instead of holding an election. It picked Pete Stracener in April 2025.', yes: 4, no: 1, abstain: 1, note: 'Ellis voted no. Box abstained.', sources: [SPC_MIN('Sept. 12, 2024', 'BoardMinutes240912'), SPC_MIN('April 10, 2025', 'BoardMinutes250410')] },
      { on: '2024-04-11', title: 'Get prices to redo the pool in Levelland', about: 'Two people spoke in favor of fixing the college’s Natatorium before the vote.', yes: 5, no: 1, note: 'Gregory voted no.', sources: [SPC_MIN('April 11, 2024', 'BoardMinutes240411')] },
    ],
  },
  schools: data.Lubbock.schools, read: data.Lubbock.read,
  who: 'Voters in Hockley County and the Whiteface school district elect the board, and they pay its property tax. People in Lubbock don’t do either one.',
  kinds: { community: 'South Plains College is based in Levelland and has campuses in Lubbock and Plainview. The government counts them as one school.', state: 'Texas Tech University Health Sciences Center trains doctors, nurses and pharmacists. Most of its students are graduate students, and the government doesn’t list its cost.' },
}

export const COLLEGES: Partial<Record<City, College>> = { 'San Antonio': SA, Austin: AUSTIN, McAllen: MCALLEN, Brownsville: BROWNSVILLE, Houston: HOUSTON, Dallas: DALLAS, 'Fort Worth': FORT_WORTH, 'El Paso': EL_PASO, 'Corpus Christi': CORPUS, Laredo: LAREDO, Midland: MIDLAND, Odessa: ODESSA, Lubbock: LUBBOCK }
for (const [city, { board: { trustees, map } }] of Object.entries(COLLEGES)) if (trustees.some((t, i) => t.d !== i + 1) || (map && trustees.some((t, i) => !t.seat !== i < map.districts.length))) throw new Error(`colleges.ts: ${city}’s trustees and seats don’t match`)
