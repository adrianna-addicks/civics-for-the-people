import raw from '../data/colleges.json'
import type { Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })
const AC = 'https://www.alamo.edu', BOOK = s('Board agendas and minutes', 'https://meetings.boardbook.org/Public/Organization/679')

/** `open` is set when nobody holds the seat. */
export interface Trustee { d: number; name: string; role?: string; before?: string; since?: string; ends: string; open?: string; source: Source }
const page = (n: number) => s('Alamo Colleges', `${AC}/about-us/leadership/board-of-trustees/trustee-profiles/district-${n}/`)
export const TRUSTEES: Trustee[] = [
  { d: 1, name: 'Joe Alderete Jr.', role: 'Chair', before: 'Government affairs consultant. On San Antonio’s city council from 1977 to 1985.', since: 'June 2010', ends: 'May 2028', source: page(1) },
  { d: 2, name: 'Nobody right now', open: 'Gloria Ray resigned in October 2026. 13 people applied for the seat, and the board takes it up on January 12, 2027. Whoever it picks serves until May 2028.', ends: 'May 2028', source: s('Alamo Colleges, applicants', `${AC}/about-us/leadership/board-of-trustees/elections/`) },
  { d: 3, name: 'Anna Uriegas Bustamante', role: 'Secretary', before: 'Music teacher at Southside High School.', since: 'May 2008', ends: 'May 2028', source: page(3) },
  { d: 4, name: 'Dr. Lorena “Lorraine” Pulido', before: 'Works in communications. Managed public relations for VIA and the city.', since: 'December 2020', ends: 'May 2032', source: page(4) },
  { d: 5, name: 'Gerald Lopez', before: 'Small business owner. Former Northside ISD trustee.', since: 'May 2024', ends: 'May 2030', source: page(5) },
  { d: 6, name: 'Dr. Gene Sprague', role: 'Assistant secretary', before: 'Cardiology professor at UT Health San Antonio for 43 years.', since: 'May 1994', ends: 'May 2030', source: page(6) },
  { d: 7, name: 'Nobody right now', open: 'Dr. Yvonne Katz died in December 2026. She had served since 2012. The board hasn’t said how it will fill the seat.', ends: 'May 2030', source: s('Alamo Colleges, Dec. 2026', `${AC}/news--events/news/2026/12-december/acd-mourns-the-passing-of-trustee-dr.-yvonne-katz/`) },
  { d: 8, name: 'Dr. Clint Kingsbery', before: 'Works on keeping students enrolled at Texas A&M–San Antonio. Chair until June 2026.', since: '2014', ends: 'May 2032', source: page(8) },
  { d: 9, name: 'Robert Garcia', before: 'CPA who owns an accounting firm.', since: 'June 2026', ends: 'May 2032', source: s('Alamo Colleges, June 2026', `${AC}/news--events/news/2026/06-june/acd-board-welcomes-new-trustee-elects-new-officers/`) },
]
export const OPEN = TRUSTEES.filter((t) => t.open).length
export const BOARD_MAP = raw.map as { box: [number, number]; districts: { x: number; y: number; shape: string }[] }
export const FIND_DISTRICT = 'https://www.bexar.org/2231/Who-represents-me-Search'
export const BOARD_SOURCES = [s('Alamo Colleges, board of trustees', `${AC}/trustee/`), s('Alamo Colleges, trustee terms', `${AC}/492302/siteassets/district/about-us/leadership/board-of-trustees/election-documents/trustee-appointment--elected-dates.pdf`), s('Bexar County district map', 'https://maps.bexar.org/arcgis/rest/services/AlamoColleges_BOT/MapServer')]

/** Cents per $100 of taxable value. */
export const COLLEGE_TAX = { now: 16.665, before: 14.915, election: 16.6955 }
export const TAX_SOURCES = [s('Alamo Colleges, notice to taxpayers, Sept. 2026', `${AC}/news--events/news/2026/09-september/notice-to-taxpayers/`), s('Alamo Colleges, tax hearing notice, Aug. 2026', `${AC}/news--events/news/2026/08-august/notice-of-tax-increase-2026`)]

/** A year is 30 credit hours: 15 in fall and 15 in spring. Fees are $3 an hour, $25 a semester and $1 a semester. */
const year = (hour: number) => 30 * (hour + 3) + 2 * (25 + 1)
export const TUITION = ([['You live in Bexar County', 109], ['You live somewhere else in Texas', 180], ['You live outside Texas', 327]] as [string, number][]).map(([who, hour]) => ({ who, hour, year: year(hour) }))
export const TUITION_SOURCES = [s('Alamo Colleges tuition and fees, 2026–27', `${AC}/49628e/siteassets/district/admission--aid/tuition--fees/fy-2026-27-tuition--fees-schedule.pdf`)]

/** Big votes by the board. `yes` is left out when the minutes don't give a count. */
export interface BoardVote { on: string; title: string; about: string; yes?: number; no?: number; note?: string; public?: { on: string; yes: number; no: number }; sources: Source[] }
export const BOARD_VOTES: BoardVote[] = [
  { on: '2026-09-15', title: 'Raise the college property tax', about: 'From 14.915 cents to 16.665 cents per $100 of property value. All of the increase pays for running the colleges.', yes: 9, no: 0, sources: [BOOK] },
  { on: '2026-06-13', title: 'Pass the 2026–27 budget', about: 'A $585.8 million budget for the five colleges.', sources: [BOOK] },
  { on: '2026-03-17', title: 'Set tuition for 2026–27', about: 'Kept it at $109 a credit hour for people who live in Bexar County.', sources: [BOOK, ...TUITION_SOURCES] },
  { on: '2025-01-28', title: 'Ask voters for $987 million', about: 'Put a bond on the ballot to build and fix up college buildings. It gets paid back with property taxes.', yes: 8, no: 0, note: 'Bustamante was absent.', public: { on: '2025-05-03', yes: 77322, no: 33734 }, sources: [BOOK, s('Bexar County official results, May 3, 2025', 'https://elections.bexar.gov/DocumentCenter/View/1226/May-3-2025-Official-Summary-Report-PDF')] },
]

export type Kind = 'community' | 'state' | 'private' | 'business'
export interface School { id: number; name: string; kind: Kind; students: number | null; grads: number | null; cost: number | null; finish: number | null; pay: number | null }
export const SCHOOLS = raw.schools as School[]
export const SCORECARD = (x: School) => `https://collegescorecard.ed.gov/school/?${x.id}`
export const READ: string = raw.read
export const KINDS: { kind: Kind; name: string; who: string; sources: Source[] }[] = [
  { kind: 'community', name: 'Community colleges', who: 'You elect the board. All five are part of Alamo Colleges, and they’re paid for partly with your property tax.', sources: [] },
  { kind: 'state', name: 'State universities', who: 'The governor picks the board, and the Texas Senate confirms it. Each university system has nine regents with six-year terms. They can’t charge a property tax.', sources: [s('UT System regents’ rules', 'https://www.utsystem.edu/sites/default/files/offices/board-of-regents/rules-regulations/10101.pdf'), s('Texas A&M System regents', 'https://www.tamus.edu/regents/?p=10808')] },
  { kind: 'private', name: 'Private nonprofit colleges', who: 'The public doesn’t vote on the board or pay a property tax for them.', sources: [] },
  { kind: 'business', name: 'For-profit schools', who: 'These are run as businesses. Most teach one trade, like nursing, welding or cosmetology.', sources: [] },
]
if (TRUSTEES.length !== BOARD_MAP.districts.length || TRUSTEES.some((t, i) => t.d !== i + 1)) throw new Error('colleges.ts: the trustees and the map don’t match')
