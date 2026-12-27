import type { City, Source } from './council'

/** Who a member was before council, and where they are in their time there. `left` counts terms after the current one. */
export interface Term { before: string; since: string; term: string; ends: string; left: string; note: string; unsure?: boolean; sources: Source[] }
const s = (label: string, url: string): Source => ({ label, url })

const TPR25 = s('Texas Public Radio, April 2025', 'https://www.tpr.org/government-politics/2025-04-01/may-2025-election-san-antonio-city-council')
const SAR = s('San Antonio Report, 2026', 'https://sanantonioreport.org/san-antonio-city-council-fundraising-stalls-donor-limits-reconsidered/')
const KUT24 = s('KUT, Oct. 2024', 'https://www.kut.org/austin/2024-10-10/austin-tx-city-council-candidates-2024-election')
const CI22 = s('Community Impact, Aug. 2022', 'https://communityimpact.com/central-austin/election/austin-city-council-races-set-with-more-than-30-candidates-on-november-ballot/')
const CBS = s('CBS Austin, Dec. 2026', 'https://cbsaustin.com/news/local/austin-council-runoff-results-set-stage-for-2027-housing-spending-decisions')
const KSAT21 = s('KSAT, June 2021', 'https://www.ksat.com/news/local/2021/06/16/meet-the-new-san-antonio-city-council/')
const bio = (d: number) => s('City of San Antonio biography', `https://www.sa.gov/Directory/Departments/Mayor-Council/City-Council/D${d}/Biography`)

const END = 'Dec. 2029'
const third = { since: 'June 2021', term: 'Third', ends: END, left: '0', note: 'Reaches the limit for council members in 2029. The mayor’s office is counted separately, so running for mayor is still allowed.' }
const second = { since: 'June 2023', term: 'Second', ends: END, left: '1', note: 'Could win one more term, but would serve only two years of it before reaching the eight-year limit.' }
const first = { since: 'June 2025', term: 'First', ends: END, left: '1', note: 'Can run for one more four-year term.' }
const last = 'Has reached two terms in a row. Could only run again by collecting signatures from 5% of voters'

export const TERMS: Record<string, Term> = {
  Jones: { ...first, before: 'Air Force intelligence officer, then under secretary of the Air Force.', sources: [s('City of San Antonio biography', 'https://www.sa.gov/Directory/Departments/Mayor-Council/Mayor/Biography'), s('San Antonio Report, June 2025', 'https://sanantonioreport.org/san-antonio-swears-in-younger-more-partisan-mayor-and-city-council/')] },
  Kaur: { ...second, before: 'Educator and real estate agent.', sources: [TPR25, SAR] },
  'McKee-Rodriguez': { ...third, before: 'High school math teacher. Also worked on the staff of the council member he replaced.', sources: [bio(2), KSAT21, SAR] },
  Viagran: { ...third, before: 'Teacher, then a civilian employee of the San Antonio Police Department.', sources: [bio(3), KSAT21, SAR] },
  Mungia: { ...first, before: 'Council staff member for the District 4 office.', sources: [TPR25, SAR] },
  Castillo: { ...third, before: 'Substitute teacher and community organizer on housing and health care.', sources: [KSAT21, SAR] },
  Galvan: { ...first, before: 'Council staff member for the District 5 office.', sources: [TPR25, SAR] },
  'Alderete Gavito': { ...second, before: 'Executive director of SA Digital Connects.', sources: [TPR25, SAR] },
  'Meza Gonzalez': { ...first, before: 'Chief of staff to Mayor Ron Nirenberg, 2020 to 2021.', sources: [TPR25, SAR] },
  Spears: { ...first, before: 'Accountant.', sources: [TPR25, SAR] },
  Whyte: { ...second, before: 'Attorney.', sources: [TPR25, SAR] },

  Watson: { before: 'Attorney. Mayor from 1997 to 2001, then a state senator for 13 years.', since: 'Jan. 2023', term: 'Second', ends: 'Jan. 2029', left: 'Unclear', unsure: true, note: 'It’s unclear if another term is allowed. The limit is two in a row, and this is the second, but the one won in 2022 was only two years long. By this site’s reading of the city charter, running again would take a petition.', sources: [s('City of Austin', 'https://austintexas.gov/mayor'), s('KVUE', 'https://www.kvue.com/article/news/politics/austin-mayor-and-council/kirk-watson-mayor-austin-re-election-announcement/269-acdef170-4a2c-4ed4-987e-23b90e29d3b2'), s('KUT, Nov. 2024', 'https://www.kut.org/austin/2024-11-14/kirk-watson-avoids-runoff-secures-new-term-as-austin-mayor')] },
  'Harper-Madison': { before: 'Small business owner.', since: 'Jan. 2019', term: 'Second', ends: 'Jan. 6, 2027', left: '0', note: 'Leaving after two terms. Misael Ramos won the seat.', sources: [s('City of Austin', 'https://austintexas.gov/district1'), CBS] },
  Fuentes: { before: 'Community health advocate with the American Heart Association.', since: 'Jan. 2021', term: 'Second', ends: 'Jan. 2029', left: '0', note: `${last} in the district.`, sources: [KUT24, s('KXAN, Nov. 2024', 'https://www.kxan.com/news/your-local-election-hq/austin-city-council-elects-candidates-react-to-results/')] },
  'Velásquez': { before: 'Marketing strategist.', since: 'Jan. 2023', term: 'First', ends: 'Jan. 6, 2027', left: '1', note: 'Already won the next term, which starts Jan. 6, 2027. That will be the second in a row, and the last without a petition.', sources: [CI22, CBS] },
  Vela: { before: 'Immigration and criminal defense attorney.', since: 'Feb. 2022', term: 'Second', ends: 'Jan. 2029', left: 'Unclear', unsure: true, note: 'It’s unclear if another term is allowed. The limit is two in a row, and the first was nearly three years of another member’s term. By this site’s reading of the city charter, that counts as one, so running again would take a petition.', sources: [KUT24, s('Austin Bulldog, 2023', 'https://theaustinbulldog.org/ruling-allows-immediate-fundraising-for-2024-elections/')] },
  Alter: { before: 'Attorney and staff member for state senators.', since: 'Jan. 2023', term: 'First', ends: 'Jan. 6, 2027', left: '1', note: 'Won the next term by 66 votes, in unofficial results. It starts Jan. 6, 2027, and would be the last without a petition.', sources: [CI22, s('Austin Chronicle, Dec. 2026', 'https://www.austinchronicle.com/news/ryan-alter-wins-re-election-in-district-5-by-razor-thin-margin/')] },
  Laine: { before: 'Real estate appraiser. Co-founded a Round Rock schools parent group.', since: 'Jan. 2025', term: 'First', ends: 'Jan. 2029', left: '1', note: 'Can run for one more four-year term.', sources: [KUT24] },
  Siegel: { before: 'Teacher, then an attorney for the City of Austin.', since: 'Jan. 2025', term: 'First', ends: 'Jan. 2029', left: '1', note: 'Can run for one more four-year term.', sources: [KUT24] },
  Ellis: { before: 'Worked in environmental policy.', since: 'Jan. 2019', term: 'Second', ends: 'Jan. 6, 2027', left: '0', note: 'Leaving after two terms. Tried to run for a third, but the petition fell 62 signatures short. Selena Xie won the seat.', sources: [s('KUT, Nov. 2022', 'https://www.kut.org/2022-11-08/austin-city-council-2022-general-election-results'), s('Austin Current, Sept. 2026', 'https://austincurrent.org/2026/09/28/austin-citycouncil-paigeellis-government-term-limits/')] },
  Qadri: { before: 'Community advocate and political campaign worker.', since: 'Jan. 2023', term: 'First', ends: 'Jan. 6, 2027', left: '1', note: 'Already won the next term, which starts Jan. 6, 2027. That will be the second in a row, and the last without a petition.', sources: [s('City of Austin', 'https://austintexas.gov/node/35977'), s('Axios Austin, Nov. 2026', 'https://www.axios.com/local/austin/2026/11/04/austin-2026-city-council-election-results')] },
  Duchen: { before: 'Worked in tech and for political organizations.', since: 'Jan. 2025', term: 'First', ends: 'Jan. 2029', left: '1', note: 'Can run for one more four-year term.', sources: [KUT24] },
}

export const LIMITS: Record<City, { text: string; sources: Source[] }> = {
  'San Antonio': {
    text: 'Members can serve eight years. Terms used to be two years long. Voters made them four years in 2024, and terms already served still count. Time as mayor is counted separately. Council later moved the next election to November 2029, with the new term starting that December.',
    sources: [s('City charter, Section 20', 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH_ARTIIIMUEL'), s('Resolution 2025-12-18-0048R', 'https://webapp9.sanantonio.gov/FileNetArchive/%7BA027EB9B-0000-C018-91BB-3CCD6A98BCA1%7D/%7BA027EB9B-0000-C018-91BB-3CCD6A98BCA1%7D.pdf')],
  },
  Austin: {
    text: 'Members can win two four-year terms in a row. To run for a third, they need signatures from 5% of the voters they represent. Finishing more than two years of someone else’s term counts as one. Where it’s unclear how a term counts, the page says so.',
    sources: [s('City charter, Article II, Section 5', 'https://library.municode.com/tx/austin/codes/code_of_ordinances?nodeId=CH_ARTIITHCO'), s('KUT, Aug. 2026', 'https://www.kut.org/austin/2026-08-20/austin-tx-paige-ellis-third-term-district-8-city-council')],
  },
}
