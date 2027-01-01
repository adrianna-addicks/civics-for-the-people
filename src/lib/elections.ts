import { membersOf, type City, type Official, type Source } from './council'
import { LIMITS, TERMS } from './terms'

const s = (label: string, url: string): Source => ({ label, url })

/** One election day. Dates come from the Texas Secretary of State's calendar. */
export interface Day { iso: string; day: string; register: string; early: string; mail: string; file: string; maybe?: boolean }
const STATE = s('Texas Secretary of State, election dates', 'https://www.sos.texas.gov/elections/important-election-dates')
const MAY: Day = { iso: '2027-05-01', day: 'Saturday, May 1, 2027', register: 'April 1', early: 'April 19 to 27', mail: 'April 20', file: 'January 13 to February 12, 2027' }
const NOV: Day = { iso: '2027-11-02', day: 'Tuesday, November 2, 2027', register: 'October 4', early: 'October 21 to November 1', mail: 'October 22', file: 'July 17 to August 16, 2027', maybe: true }

/** `ends` is how the terms that are up are written in terms.ts, and `seats` is how many there should be. The build stops if they don't match. */
interface Vote2027 { on: Day; ends: string; seats: number; what: string; also?: string; page: Source; sources: Source[] }
export const UP: Partial<Record<City, Vote2027>> = {
  'Fort Worth': { on: MAY, ends: 'May 2027', seats: 11, what: 'The mayor and all ten council seats', page: s('City of Fort Worth, elections', 'https://www.fortworthtexas.gov/elections'), sources: [STATE] },
  McAllen: { on: MAY, ends: 'May 2027', seats: 3, what: 'City commissioners for Districts 4, 5 and 6', also: 'Seats on the city’s public utility board are on the same ballot.', page: s('City of McAllen, elections', 'https://www.mcallen.net/departments/secretary/city-elections'), sources: [STATE] },
  Brownsville: { on: MAY, ends: 'May 2027', seats: 4, what: 'The mayor and three commissioners: at-large A, District 1 and District 2', page: s('City of Brownsville, 2027 elections', 'https://www.brownsvilletx.gov/2605/2027-Municipal-Elections'), sources: [STATE] },
  Houston: { on: NOV, ends: 'Jan. 2028', seats: 17, what: 'The mayor and all 16 council seats', also: 'The city controller is on the same ballot. The controller doesn’t vote on council.', page: s('City of Houston, 2027 election', 'https://houstontx.gov/election/2027/general-info.html'), sources: [STATE] },
  Dallas: { on: NOV, ends: 'Nov. 2027', seats: 15, what: 'The mayor and all 14 council seats', also: 'Council moved this election from May to November.', page: s('City of Dallas, elections', 'https://dallascityhall.com/government/citysecretary/elections/Pages/elections.aspx'), sources: [s('Dallas Resolution 25-1776', 'https://citysecretary2.dallascityhall.com/pdf/Elections/25-1776_MAY-NOV.pdf'), STATE] },
  Midland: { on: NOV, ends: 'Jan. 2028', seats: 4, what: 'Districts 1 and 2 and both at-large seats', page: s('City of Midland, January 2026', 'https://www.midlandtexas.gov/m/newsflash/home/detail/1843'), sources: [STATE] },
}
/** Cities with no regular council election in 2027. */
export const LATER: Partial<Record<City, string>> = { Lubbock: 'May 2028', Austin: 'November 2028', 'El Paso': 'November 2028', 'Corpus Christi': 'November 2028', Laredo: 'November 2028', Odessa: 'November 2028', 'San Antonio': 'November 2029' }
export const laterSources = (c: City) => LIMITS[c].sources

export const seatsUp = (c: City): Official[] => { const u = UP[c]; return u ? membersOf(c).filter((m) => TERMS[m.id].ends === u.ends) : [] }
for (const c of Object.keys(UP) as City[]) if (seatsUp(c).length !== UP[c]!.seats) throw new Error(`elections.ts: ${c} has ${seatsUp(c).length} seats up, expected ${UP[c]!.seats}`)
export const ALL_UP = (Object.keys(UP) as City[]).reduce((n, c) => n + UP[c]!.seats, 0)
export const isUp = (m: Official) => TERMS[m.id].ends === UP[m.city]?.ends

/** People who have said they won't run for the same seat again. */
const LEAVING: Record<string, Source> = { Parker: s('CultureMap Fort Worth, Dec. 2026', 'https://fortworth.culturemap.com/news/city-life/mayor-mattie-parker-no-reelection/') }
export const canRun = (m: Official): { says: string; source?: Source } => {
  const t = TERMS[m.id]
  return LEAVING[m.id] ? { says: 'Not running again', source: LEAVING[m.id] } : t.unsure ? { says: 'Unclear if another term is allowed' } : t.left === '0' ? { says: 'Can’t run for this seat again: term limit' } : { says: 'Can run again' }
}
