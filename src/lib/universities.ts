import raw from '../data/universities.json'
import { COLLEGES, type School } from './colleges'
import type { City, Source } from './council'
import { AM_VOTES, TECH_VOTES, TSU_VOTES, UH_VOTES, UNT_VOTES, UT_VOTES, type RegentVote } from './regent-votes'

const s = (label: string, url: string): Source => ({ label, url })

/** Prices, who gets in and graduate students, from the College Scorecard. Null means the government doesn’t list it. `low` and `high` are the yearly cost after aid for families making under $30,000 and over $110,000. */
export interface Extra { texas: number | null; outside: number | null; low: number | null; high: number | null; admit: number; grads: number }
const EXTRA = raw as unknown as Record<string, Extra>

export interface Regent { name: string; role?: string; job: string; from: string; ends: string }
export type SystemKey = 'ut' | 'am' | 'uh' | 'tsu' | 'unt' | 'tech'
export interface System { name: string; votes: { about: string; list: RegentVote[] }; regents: Regent[]; empty?: string; notes: string[]; meetings: Source; sources: Source[] }

const TAMUS = 'https://hub.tamus.edu/regents/', TSU = 'https://www.tsu.edu/about/board-of-regents/'
/** The boards that run the state universities in these cities. Each has nine seats. Read January 1, 2027. */
export const SYSTEMS: Record<SystemKey, System> = {
  ut: {
    name: 'UT System', notes: [], votes: { about: 'This site read the minutes the UT regents posted from August 2024 to August 2026 and picked the biggest votes. None of them show a regent voting no. A few regents sat out votes because of financial ties or a board they’d served on. The minutes for November and December 2026 aren’t posted yet.', list: UT_VOTES }, meetings: s('UT System meetings and how to ask to speak', 'https://www.utsystem.edu/offices/board-of-regents/meetings'),
    sources: [s('UT System, current regents', 'https://www.utsystem.edu/offices/board-of-regents/current-regents')],
    regents: [
      { name: 'Kevin P. Eltife', role: 'Chair', job: 'Real estate investor and developer', from: 'Tyler', ends: 'February 2027' },
      { name: 'Dr. Nolan Perez', job: 'Physician', from: 'Harlingen', ends: 'February 2027' },
      { name: 'Stuart W. Stedman', job: 'Runs a family investment office', from: 'Houston', ends: 'February 2027' },
      { name: 'Janiece Longoria', role: 'Vice chair', job: 'Lawyer', from: 'Houston', ends: 'February 2029' },
      { name: 'James C. “Rad” Weaver', role: 'Vice chair', job: 'Businessman', from: 'San Antonio', ends: 'February 2029' },
      { name: 'Robert P. Gauntt', job: 'Investor', from: 'Austin', ends: 'February 2029' },
      { name: 'Christina Melton Crain', job: 'Lawyer who runs a group that helps people leaving prison', from: 'Dallas', ends: 'February 2031' },
      { name: 'Jodie Lee Jiles', job: 'Commercial real estate', from: 'Houston', ends: 'February 2031' },
      { name: 'Kelcy L. Warren', job: 'CEO of Energy Transfer, a pipeline company', from: 'Dallas', ends: 'February 2031' },
    ],
  },
  am: {
    name: 'Texas A&M System', notes: [], votes: { about: 'This site read the minutes the Texas A&M regents posted from August 2024 to September 2026 and picked the biggest votes. Regents voted no only once in those minutes, and that vote is at the bottom. Minutes for meetings after September 2026 aren’t posted yet.', list: AM_VOTES }, meetings: s('Texas A&M System meeting dates', `${TAMUS}schedule/`),
    sources: [s('Texas A&M System, regents', TAMUS), s('Texas A&M System, 2026 financial report', 'https://assets.system.tamus.edu/files/treasury/pdf/FY2026_The_Texas_A&M_University_System_Unaudited_Annual_Financial_Report.pdf')],
    regents: [
      { name: 'Robert L. Albritton', role: 'Chair', job: 'Runs an investment company', from: 'Fort Worth', ends: 'February 2027' },
      { name: 'James R. “Randy” Brooks', job: 'Partner in a fuel company', from: 'San Angelo', ends: 'February 2027' },
      { name: 'William “Bill” Mahomes Jr.', job: 'Lawyer', from: 'Dallas', ends: 'February 2027' },
      { name: 'David Baggett', job: 'Runs a business advice firm', from: 'Houston', ends: 'February 2029' },
      { name: 'John W. Bellinger', job: 'Started a food safety testing company', from: 'San Antonio', ends: 'February 2029' },
      { name: 'Sam Torn', job: 'Runs summer camps', from: 'Houston', ends: 'February 2029' },
      { name: 'Jay Graham', role: 'Vice chair', job: 'Runs an oil and gas company', from: 'Bryan', ends: 'February 2031' },
      { name: 'Michael A. “Mike” Hernandez III', job: 'Owns car dealerships and a leasing company', from: 'Fort Worth', ends: 'February 2031' },
      { name: 'Kelley Sullivan Georgiades', job: 'Rancher', from: 'Houston', ends: 'February 2031' },
    ],
  },
  uh: {
    name: 'University of Houston System', votes: { about: 'This site read the minutes the UH regents posted from August 2024 to May 2026 and picked the biggest votes. None of them show a regent voting no. Minutes for meetings after May 2026 aren’t posted yet, so the August 2026 vote comes from news reports.', list: UH_VOTES }, notes: [], meetings: s('UH System meetings', 'https://uhsystem.edu/board-of-regents/meetings/'),
    sources: [s('UH System, board members', 'https://uhsystem.edu/board-of-regents/board-members/index.php'), s('Texas State Directory', 'https://www.txdirectory.com/online/abc/detail.php?id=121')],
    regents: [
      { name: 'Beth Madison', job: 'Insurance executive', from: 'Houston', ends: 'August 2027' },
      { name: 'Ricky A. Raven', role: 'Vice chair', job: 'Lawyer for Deere & Company', from: 'Sugar Land', ends: 'August 2027' },
      { name: 'Patrick J. Fertitta', job: 'Director at Fertitta Entertainment, which owns the Rockets', from: 'Houston', ends: 'August 2027' },
      { name: 'Jack B. Moore', role: 'Chair', job: 'Retired CEO of Cameron, an oil equipment company', from: 'Houston', ends: 'August 2029' },
      { name: 'Gregory C. King', role: 'Secretary', job: 'Partner in an energy investment firm', from: 'San Antonio', ends: 'August 2029' },
      { name: 'Bryan F. Clark', job: 'Accountant', from: 'Friendswood', ends: 'August 2029' },
      { name: 'Alonzo Cantu', job: 'Runs a construction company and chairs a bank', from: 'McAllen', ends: 'August 2031' },
      { name: 'Dr. Thomas A. “Tommy” Lucas Jr.', job: 'Eye doctor', from: 'Harker Heights', ends: 'August 2031' },
      { name: 'Lynden B. Rose', job: 'Lawyer', from: 'Houston', ends: 'August 2031' },
    ],
  },
  tsu: {
    name: 'Texas Southern University', votes: { about: 'This site read the minutes Texas Southern’s regents posted from August 2024 to September 2026 and picked the biggest votes. Somebody voted no at five of those meetings. Minutes for November and December 2026 aren’t posted yet.', list: TSU_VOTES }, empty: 'One seat is empty. Its term ends in February 2027.', meetings: s('Texas Southern agendas and meetings', 'https://meetings.boardbook.org/Public/Organization/2066'),
    notes: ['Texas Southern isn’t part of a bigger system, so it has its own board.', 'The university’s page says Ahmadi’s term ends in 2032. The governor’s office says 2029, so this page uses 2029.'],
    sources: [s('Texas Southern, board of regents', TSU), s('Texas State Directory', 'https://www.txdirectory.com/online/abc/detail.php?id=168'), s('Governor’s office, Ahmadi', 'https://gov.texas.gov/news/post/governor-abbott-appoints-ahmadi-to-texas-southern-university-board-of-regents')],
    regents: [
      { name: 'Marilyn A. Rose', role: 'Secretary', job: 'Accountant at the Harris County Sheriff’s Office', from: 'Houston', ends: 'February 2027' },
      { name: 'Caroline Baker Hurley', job: 'Retired state district judge', from: 'Houston', ends: 'February 2027' },
      { name: 'James M. Benham', role: 'Chair', job: 'CEO of an insurance software company', from: 'College Station', ends: 'February 2029' },
      { name: 'Dr. Richard A. Johnson III', role: 'Second vice chair', job: 'Director at the Texas Public Policy Foundation', from: 'Houston', ends: 'February 2029' },
      { name: 'Paloma Z. Ahmadi', job: 'Lawyer for a staffing company', from: 'Shavano Park', ends: 'February 2029' },
      { name: 'Lauren A. Gore', role: 'Vice chair', job: 'Partner in an investment firm', from: 'Houston', ends: 'February 2031' },
      { name: 'Ben H. Proler', job: 'Commercial manager at Shell', from: 'Houston', ends: 'February 2031' },
      { name: 'Alithea Z. Sullivan', job: 'Lawyer', from: 'Austin', ends: 'February 2031' },
    ],
  },
  unt: {
    name: 'University of North Texas System', votes: { about: 'This site read the minutes the UNT regents posted from November 2024 to October 2026 and picked the biggest votes. They give a count for each vote, and nobody voted no. Minutes for the November 2026 meeting aren’t posted yet.', list: UNT_VOTES }, notes: ['Denis’s and Scott’s terms ended in May 2025. Regents stay until the governor picks somebody new and the Senate confirms them.'], meetings: s('UNT System board of regents', 'https://www.untsystem.edu/board-regents/index.php'),
    sources: [s('UNT System, board of regents', 'https://www.untsystem.edu/board-regents/index.php')],
    regents: [
      { name: 'Melisa Denis', role: 'Vice chair', job: 'Accountant who used to work at KPMG', from: 'Coppell', ends: 'May 2025' },
      { name: 'Dr. John Scott Jr.', job: 'Physician', from: 'Keller', ends: 'May 2025' },
      { name: 'Ashok “A.K.” Mago', job: 'Runs his own firm', from: 'Dallas', ends: 'May 2027' },
      { name: 'Laura Wright', job: 'Retired chief financial officer of Southwest Airlines', from: 'Dallas', ends: 'May 2027' },
      { name: 'Lindy Rydman', job: 'Co-owns Spec’s liquor stores', from: 'Houston', ends: 'May 2027' },
      { name: 'Carlos Munguia', role: 'Chair', job: 'Runs Amegy Bank in Dallas-Fort Worth', from: 'University Park', ends: 'May 2029' },
      { name: 'Cathy Bryce', job: 'Retired superintendent of Highland Park ISD', from: 'Argyle', ends: 'May 2029' },
      { name: 'Terri West', job: 'Retired Texas Instruments executive', from: 'Lucas', ends: 'May 2029' },
      { name: 'Lynn Gravley', job: 'Runs a freight logistics company', from: 'Gunter', ends: 'May 2031' },
    ],
  },
  tech: {
    name: 'Texas Tech System', votes: { about: 'This site read the minutes the Texas Tech regents posted from August 2024 to August 2026 and picked the biggest votes. None of them show a regent voting no. Minutes for meetings after August 2026 aren’t posted yet.', list: TECH_VOTES }, empty: 'One seat is empty. Pat Gordon of El Paso resigned in February 2026. The term ends in January 2027.', notes: [], meetings: s('Texas Tech System board of regents and meetings', 'https://www.texastech.edu/board-of-regents/'),
    sources: [s('Texas Tech System, board of regents', 'https://www.texastech.edu/board-of-regents/'), s('FOX 34, Nov. 2026', 'https://www.fox34.com/2026/11/04/terms-university-systems-regents-expire-weeks-after-hinojosa-takes-office-texas-governor/')],
    regents: [
      { name: 'Cody Campbell', role: 'Chair', job: 'Runs an oil and gas company', from: 'Fort Worth', ends: 'January 2027' },
      { name: 'Arcilia Acosta', job: 'Runs a construction company', from: 'Dallas', ends: 'January 2027' },
      { name: 'Clay Cash', job: 'Ranching, real estate, and oil and gas', from: 'Lubbock', ends: 'January 2029' },
      { name: 'Tim Culp', job: 'Owns an energy company', from: 'Midland', ends: 'January 2029' },
      { name: 'Dr. Shelley Sweatt', job: 'Runs a foundation. Worked 32 years in public schools', from: 'Wichita Falls', ends: 'January 2029' },
      { name: 'Dustin R. Womble', role: 'Vice chair', job: 'Started a software company. Now an investor', from: 'Lubbock', ends: 'January 2031' },
      { name: 'Doug McReaken', job: 'Runs businesses and invests', from: 'Pearland', ends: 'January 2031' },
      { name: 'Donald R. Sinclair', job: 'Investor who ran a natural gas company', from: 'Houston', ends: 'January 2031' },
    ],
  },
}

/** Which board runs each state university. */
const RUN_BY: Record<number, SystemKey> = { 229027: 'ut', 459949: 'am', 228778: 'ut', 227368: 'ut', 225511: 'uh', 225432: 'uh', 225414: 'uh', 229063: 'tsu', 228787: 'ut', 484905: 'unt', 228769: 'ut', 228796: 'ut', 224147: 'am', 226152: 'am', 229018: 'ut', 229115: 'tech' }
/** Boards in each city, in the order to show them, and state schools that mostly teach graduate students. */
const TOWN: Partial<Record<City, { boards: SystemKey[]; also?: string }>> = {
  'San Antonio': { boards: ['ut', 'am'], also: 'UT San Antonio also has a health campus that trains doctors, nurses and dentists. Most of its students are graduate students.' },
  Austin: { boards: ['ut'] },
  McAllen: { boards: ['ut'], also: 'UTRGV isn’t in McAllen. Its campuses are in Edinburg and Brownsville.' },
  Brownsville: { boards: ['ut'], also: 'UTRGV has campuses in Brownsville and Edinburg. These numbers cover both.' },
  Houston: { boards: ['uh', 'tsu', 'ut'], also: 'The UT System also runs UTHealth Houston and MD Anderson here. They mostly teach graduate and medical students.' },
  Dallas: { boards: ['ut', 'unt'], also: 'UT Dallas is next door in Richardson. The UT System also runs UT Southwestern, a medical school in Dallas.' },
  'Fort Worth': { boards: ['ut', 'unt', 'am'], also: 'Texas A&M has its law school and a research campus downtown. UT Arlington is next door in Arlington. The UNT System also runs UNT Health Fort Worth, which mostly teaches graduate and medical students.' },
  'El Paso': { boards: ['ut', 'tech'], also: 'The Texas Tech System runs Texas Tech Health El Paso, which trains doctors, nurses and dentists.' },
  'Corpus Christi': { boards: ['am'] },
  Laredo: { boards: ['am', 'ut'], also: 'The UT System also runs a health education center here. The government doesn’t list a cost for Texas A&M International’s lowest-income families.' },
  Midland: { boards: ['ut', 'tech'], also: 'UT Permian Basin is next door in Odessa, with a smaller campus in Midland. The Texas Tech System’s health school also has a campus here, where it trains physician assistants.' },
  Odessa: { boards: ['ut', 'tech'], also: 'The Texas Tech System’s health school also has a campus here. The government doesn’t list a cost for UT Permian Basin’s highest-income families.' },
  Lubbock: { boards: ['tech'], also: 'The Texas Tech System also runs Texas Tech University Health Sciences Center here. It trains doctors, nurses and pharmacists, and most of its students are graduate students.' },
}

export type University = School & Extra & { board?: SystemKey }
export interface Town { state: University[]; private: University[]; boards: SystemKey[]; also?: string }
/** Universities with at least 500 undergraduates. The smaller ones are in the full list. */
export function universities(city: City): Town {
  const list = (COLLEGES[city]?.schools ?? []).filter((x) => EXTRA[x.id]).map((x) => ({ ...x, ...EXTRA[x.id], board: RUN_BY[x.id] })), t = TOWN[city]!
  return { ...t, state: list.filter((x) => x.kind === 'state'), private: list.filter((x) => x.kind === 'private') }
}
for (const x of Object.values(COLLEGES).flatMap((c) => c.schools)) if (x.kind === 'state' && EXTRA[x.id] && !RUN_BY[x.id]) throw new Error(`universities.ts: nobody runs ${x.name}`)
for (const y of Object.values(SYSTEMS)) if (y.regents.length + (y.empty ? 1 : 0) !== 9) throw new Error(`universities.ts: ${y.name} doesn’t add up to nine seats`)
