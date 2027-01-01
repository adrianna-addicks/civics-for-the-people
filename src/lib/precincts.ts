import raw from '../data/by-district.json'
import { ELECTIONS, QUESTIONS, type Ask, type Question } from './ballot'
import type { Source } from './council'

type Pair = [number, number]
/** The public vote by council district. `split` is precincts in more than one district. `elsewhere` is what the precinct files leave out.
    `close` lists rows that are nearly tied, or that would flip if every precinct on the district’s edge were added. */
interface Counted { rows: Pair[]; split: Pair; elsewhere: Pair; close: number[] }
interface Summary { precincts: number; split: number; districts: string[]; asks: Record<string, Counted> }
export const BY_DISTRICT = raw as unknown as Record<string, Summary>

/** What the map reads from /precincts. Votes of -1 mean fewer than 10 people answered, so the split isn’t shown. */
export interface PrecinctFile { box: Pair; names: string[]; where: string[]; shapes: string[]; lines: { d: string; p: string; x: number; y: number }[]; asks: Record<string, { y: number[]; n: number[] }> }

const s = (label: string, url: string): Source => ({ label, url }), CLARITY = 'https://results.enr.clarityelections.com/TX/'
const MAP = 'This site matched each precinct to a council district by laying the state’s precinct map over the city’s district map. A precinct counts toward a district when at least 95% of it is inside.'
const RACES = `${MAP} Where the map wasn’t clear, it also counts if at least 95% of its voters were in that district’s last council race.`
/** Where the precinct counts came from, how they were matched, and what they leave out. */
export const PRECINCTS: Record<string, { how: string; missing?: string; turnout?: Pair[]; sources: Source[] }> = {
  'sa-26': { how: 'The county’s May 2025 council election shows which district each precinct votes in. This site used the state’s precinct map for the few that are new since then.', sources: [s('Bexar County official precinct results, Nov. 2026', 'https://elections.bexar.gov/DocumentCenter/View/2167'), s('Bexar County precinct results, May 2025', 'https://elections.bexar.gov/DocumentCenter/View/1224')] },
  'au-26': { how: RACES, missing: 'Hays County', sources: [s('Travis County precinct results, Nov. 2026', `${CLARITY}Travis/127492/`), s('Williamson County precinct results, Nov. 2026', `${CLARITY}Williamson/127488/`)] },
  'au-25': { how: RACES, missing: 'Williamson and Hays counties. Much of District 6 is in Williamson County, so its total here is only part of the district', sources: [s('Travis County precinct results, Nov. 2025', `${CLARITY}Travis/124687/`)] },
  'hou-26': { how: MAP, missing: 'Fort Bend and Montgomery counties', sources: [s('Harris County official canvass, Nov. 2026, pages 8970 to 9013', 'https://files.harrisvotes.com//harrisvotes/prd/Reports/Official-Canvass-Results-11-10-2026-08-35-10-PM.pdf')] },
  'dal-26': { how: RACES, sources: [s('Dallas County precinct results, Nov. 2026', `${CLARITY}Dallas/127396/`), s('Collin County results, Nov. 2026', 'https://www.collincountytx.gov/Elections/election-results'), s('Denton County precinct results, Nov. 2026', `${CLARITY}Denton/127398/`)] },
  'fw-26': { how: MAP, missing: 'Parker and Wise counties', sources: [s('Tarrant County precinct results, May 2026', `${CLARITY}Tarrant/126069/`), s('Denton County precinct results, May 2026', `${CLARITY}Denton/126278/`)] },
  'ep-24': { how: MAP, sources: [s('El Paso County official precinct results, Nov. 2024', 'https://ep-county-elections-production.s3.amazonaws.com/documents/files/000/005/794/original/PCT_BY_PCT_RES.pdf')] },
  'cc-26': { how: 'The county’s report lists which precincts vote in each council race. Precincts 16 and 72 cross a line, but almost everyone who voted there lives on one side (762 of 777 people, and 590 of 595), so they’re counted on that side.', turnout: [[14038, 36047], [17634, 39282], [15779, 38215], [19700, 41337], [22537, 43875]], sources: [s('Nueces County official precinct count, attached to item 2, Nov. 17, 2026', 'https://corpuschristi.legistar.com/MeetingDetail.aspx?ID=1438303&GUID=4E547202-50D0-4298-BED3-9A56F486B175')] },
  'lar-26': { how: MAP, sources: [s('Webb County precinct results, Nov. 2026, pages 81 to 83', 'https://www.webbcountytx.gov/DocumentCenter/View/12290')] },
  'lar-25': { how: MAP, sources: [s('Webb County precinct results, May 2025', 'https://www.webbcountytx.gov/DocumentCenter/View/2293/05-03-2025-City-Bond-Election-PDF')] },
  'mc-24': { how: `${MAP} The city posts its district map as a picture, so this site lined it up with the city limits. Precincts right on a line could be placed wrong.`, sources: [s('Hidalgo County precinct results, Nov. 2024', `${CLARITY}Hidalgo/122498/`)] },
  'bv-26': { how: MAP, sources: [s('Cameron County precinct results for Brownsville, Nov. 2026', 'https://cameroncountytx.gov/elections/wp-content/uploads/2026/12/CBR_City_of_Brownsville_PCTxPCT.pdf')] },
  'lub-24n': { how: MAP, sources: [s('Lubbock County precinct results, Nov. 2024', `${CLARITY}Lubbock/122846/`)] },
  'lub-24m': { how: MAP, sources: [s('Lubbock County official precinct results, May 2024', 'https://votelubbock.gov/wp-content/uploads/City-of-Lubbock-Precinct-Results-With-OU-05.10.24.pdf')] },
  'od-26': { how: 'Ector County splits its precinct count along council district lines, so every vote lands in one district. The map shows whole precincts.', sources: [s('Ector County official precinct results, Nov. 2026', 'https://www.ectorcountytx.gov/DocumentCenter/View/3718'), s('Midland County precinct results, Nov. 2026', `${CLARITY}Midland/127299/`)] },
}
export const SHAPES = s('Precinct map: Texas Legislative Council', 'https://data.capitol.texas.gov/dataset/precincts')

export interface Pick { q: Question; ask: Ask; key: string }
export const picksOf = (city: string): Pick[] => QUESTIONS.filter((q) => q.city === city && BY_DISTRICT[q.election]).flatMap((q) => q.asks.map((ask) => ({ q, ask, key: `${q.id}:${ask.letter}` })))

// Stop the build if a question has no precinct counts, or the parts don’t add up to the official total.
for (const q of QUESTIONS) for (const a of q.asks) {
  const e = BY_DISTRICT[q.election], c = e?.asks[`${q.id}:${a.letter}`], sum = (i: 0 | 1) => c.rows.reduce((t, r) => t + r[i], c.split[i] + c.elsewhere[i])
  if (!c || !PRECINCTS[q.election] || !ELECTIONS[q.election]) throw new Error(`precincts.ts: ${q.city} ${q.id} ${a.letter} has no precinct counts`)
  if (sum(0) !== a.yes || sum(1) !== a.no || c.rows.length !== e.districts.length) throw new Error(`precincts.ts: ${q.city} ${q.id} ${a.letter} doesn’t add up to the official count`)
  if ((c.elsewhere[0] + c.elsewhere[1] > 10) !== !!PRECINCTS[q.election].missing) throw new Error(`precincts.ts: ${q.election} needs to say what its precinct files leave out`)
}
