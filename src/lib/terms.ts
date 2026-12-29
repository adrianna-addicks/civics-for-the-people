import type { City, Source } from './council'

/** Who a member was before council, and where they are in their time there. `left` counts terms after the current one. */
export interface Term { before: string; since: string; term: string; ends: string; left: string; note: string; unsure?: boolean; sources: Source[] }
const s = (label: string, url: string): Source => ({ label, url })

const FWCH = s('Fort Worth charter, Chapter III', 'https://codelibrary.amlegal.com/codes/ftworth/latest/ftworth_tx/0-0-0-78')
const FWOFF = s('City of Fort Worth, elected officials', 'https://www.fortworthtexas.gov/government/elected-officials')
const FWJOBS = s('Fort Worth Report, June 2023', 'https://fortworthreport.org/2023/06/27/outside-employment-poses-ethical-questions-for-city-council-how-will-fort-worths-mayor-navigate-her-big-new-job/')
const MCAL = s('City of McAllen, list of elected officials', "https://mcallen.net/docs/default-source/city-secretary/reports/current-elected-official's-list--on-web.pdf?sfvrsn=8")
const MCAC = s('McAllen charter, Article 3, Section 9', 'https://ecode360.com/43386347')
const MC25 = s('The Monitor, Feb. 2025', 'https://myrgv.com/featured/2025/02/20/candidates-set-for-mcallen-municipal-election/')
const BROC = s('Brownsville charter, Article V', 'https://library.municode.com/tx/brownsville/codes/code_of_ordinances?nodeId=PTICH_ARTVADPR_S19INCO')
const bro = (page: string) => s('City of Brownsville biography', `https://www.brownsvilletx.gov/${page}`)
const TPR25 = s('Texas Public Radio, April 2025', 'https://www.tpr.org/government-politics/2025-04-01/may-2025-election-san-antonio-city-council')
const SAR = s('San Antonio Report, 2026', 'https://sanantonioreport.org/san-antonio-city-council-fundraising-stalls-donor-limits-reconsidered/')
const KUT24 = s('KUT, Oct. 2024', 'https://www.kut.org/austin/2024-10-10/austin-tx-city-council-candidates-2024-election')
const CI22 = s('Community Impact, Aug. 2022', 'https://communityimpact.com/central-austin/election/austin-city-council-races-set-with-more-than-30-candidates-on-november-ballot/')
const CBS = s('CBS Austin, Dec. 2026', 'https://cbsaustin.com/news/local/austin-council-runoff-results-set-stage-for-2027-housing-spending-decisions')
const KSAT21 = s('KSAT, June 2021', 'https://www.ksat.com/news/local/2021/06/16/meet-the-new-san-antonio-city-council/')
const bio = (d: number) => s('City of San Antonio biography', `https://www.sa.gov/Directory/Departments/Mayor-Council/City-Council/D${d}/Biography`)

const mid = (n: number) => s('City of Midland biography', `https://www.midlandtexas.gov/directory.aspx?EID=${n}`)
const ode = (n: number) => s('City of Odessa biography', `https://www.odessa-tx.gov/directory.aspx?EID=${n}`)
const MID26 = s('City of Midland, Jan. 2026', 'https://www.midlandtexas.gov/m/newsflash/home/detail/1843')
const MID25 = s('First Alert 7, Jan. 2025', 'https://www.firstalert7.com/2025/01/14/midland-city-council-members-sworn-new-term/')
const OD24 = s('Odessa American, Nov. 2024', 'https://www.oaoa.com/local-news/the-squad-swept-out-of-office-by-newcomers/')
const OD26 = s('KMID, Nov. 2026', 'https://www.yourbasin.com/odessa/odessa-city-council-members-sworn/')

const houb = (d: string) => s('City of Houston biography', `https://www.houstontx.gov/council/${d}/about`)
const HOUC = s('Houston city charter, Article V, Section 6a', 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH_ARTVOFEL')
const HOU20 = s('City of Houston, Jan. 2020', 'https://houstontx.gov/police/nr/2019/nov/nr111819-1')
const hou1 = { since: 'Jan. 2024', term: 'First', ends: 'Jan. 2028', left: '1', note: 'Can run for one more four-year term.' }
const hou2 = { since: 'Jan. 2020', term: 'Second', ends: 'Jan. 2028', left: '0', note: 'In a second term, which is the limit for this office. Running for mayor or city controller is still allowed.' }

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

  Whitmire: { before: 'Attorney. State representative for 10 years, then state senator for 40.', since: 'Jan. 2024', term: 'First', ends: 'Jan. 2028', left: '1', note: 'Can run for one more four-year term.', sources: [s('City of Houston biography', 'https://houstontx.gov/mayor/bio'), HOUC] },
  Peck: { ...hou2, before: 'Worked for state and city officials who represented District A.', sources: [houb('a'), HOUC] },
  Jackson: { ...hou2, since: 'Dec. 2020', before: 'Mortgage lender, then an advocate for changing how the justice system treats children.', note: 'Took office almost a year late because a court fight held up the runoff. That term still counts, because she served more than half of it, so this one is the last in this office.', sources: [houb('b'), s('Ballotpedia', 'https://ballotpedia.org/Tarsha_Jackson'), HOUC] },
  Panzarella: { before: 'Renewable energy developer and neighborhood leader in Fourth Ward.', since: 'May 2026', term: 'Finishing another member’s', ends: 'Jan. 2028', left: '2', note: 'Won a special election after Abbie Kamin left to run for county attorney. Serving less than half a term does not count toward the limit, so two full terms are still allowed.', sources: [houb('c'), s('Community Impact, July 2026', 'https://communityimpact.com/houston/heights-river-oaks-montrose/government/2026/07/02/qa-get-to-know-new-district-c-council-member-joe-panzarella'), HOUC] },
  'Evans-Shabazz': { ...hou2, before: 'Teacher and Houston ISD evaluation specialist. Chaired the Houston Community College board.', sources: [houb('d'), HOU20, HOUC] },
  Flickinger: { ...hou1, before: 'Owner of a family machine business. Worked 27 years as a logistics executive.', sources: [houb('e'), HOUC] },
  Thomas: { ...hou2, before: 'Led nonprofits. Served a term on the Alief ISD school board.', sources: [s('City of Houston biography', 'https://houstontx.gov/council/f/about.html'), s('Ballotpedia', 'https://ballotpedia.org/Tiffany_Thomas'), HOUC] },
  Huffman: { before: 'Prosecutor, then a lawyer for the Houston Police Officers’ Union.', since: 'Feb. 2022', term: 'First full', ends: 'Jan. 2028', left: '1', note: 'Can run for one more four-year term. First won a special election and served just under two years of another member’s term. The charter counts a term only if someone serves at least half of it.', sources: [s('City of Houston biography', 'https://www.houstontx.gov/council/g/'), HOUC] },
  'Mario Castillo': { ...hou1, before: 'Worked in public health. Former chief of staff for the District H office.', sources: [houb('h'), HOUC] },
  Martinez: { ...hou1, before: 'Worked for nonprofits and in local government.', sources: [houb('i'), HOUC] },
  Pollard: { ...hou2, before: 'Attorney. Played professional basketball overseas.', sources: [houb('j'), HOU20, HOUC] },
  'Castex-Tatum': { before: 'Director of constituent services for the District K office. Served on the San Marcos City Council.', since: 'May 2018', term: 'Second full', ends: 'Jan. 2028', left: '0', note: 'In a second full term, which is the limit for this office. The part of another member’s term served from 2018 does not count.', sources: [s('City of Houston biography', 'https://houstontx.gov/council/k/index.html'), s('Defender Network, May 2018', 'https://defendernetwork.com/news/local-state/martha-castex-tatum-wins-district-k-council-seat/'), HOUC] },
  Ramirez: { ...hou1, before: 'Prosecutor for the Harris County District Attorney from 1989 to 2016.', sources: [houb('1'), HOUC] },
  Davis: { ...hou1, before: 'Pastor and Army veteran.', sources: [houb('2'), HOUC] },
  Carter: { ...hou1, before: 'Senior vice president for the Houston Astros and head of the team’s foundation.', sources: [houb('3'), HOUC] },
  Salinas: { before: 'Trial attorney.', since: 'Jan. 2026', term: 'Finishing another member’s', ends: 'Jan. 2028', left: 'Unclear', unsure: true, note: 'It’s unclear if one more term is allowed or two. The charter counts a term if someone serves at least half of it. Salinas took office January 6, 2026, days after the halfway point.', sources: [houb('4'), s('Ballotpedia', 'https://ballotpedia.org/Alejandra_Salinas'), HOUC] },
  Alcorn: { ...hou2, before: 'Longtime City Hall staff member who worked on budgets and flood recovery.', sources: [houb('5'), HOU20, HOUC] },

  Parker: { before: 'Chief of staff at Cook Children’s, a hospital system, a part-time job she held while mayor in 2023.', since: 'June 2021', term: 'Third', ends: 'May 2027', left: 'No limit', note: 'The job is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWJOBS, FWOFF, FWCH] },
  Flores: { before: 'Engineer. Worked for Lockheed Martin and Raytheon.', since: '2017', term: 'Fifth', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [s('City of Fort Worth, Carlos Flores', 'https://www.fortworthtexas.gov/government/elected-officials/carlos-flores'), FWOFF, FWCH] },
  Crain: { before: 'Real estate broker. Worked for a former mayor and two members of Congress.', since: '2021', term: 'Third', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [s('Fort Worth Business Press, 2021', 'https://fortworthbusiness.com/?p=109388'), FWOFF, FWCH] },
  Lauersdorf: { before: 'Marine veteran. Owner of a real estate photography company.', since: 'May 2023', term: 'Second', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWJOBS, s('Fort Worth Inc., 2023', 'https://fortworthinc.com/news/two-new-members-take-their-seats-on-the-fort-worth-city-coun/'), FWOFF, FWCH] },
  Peoples: { before: 'Retired AT&T executive.', since: 'May 2025', term: 'First', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWOFF, FWCH] },
  'Mia Hall': { before: 'Runs strategic recruitment for Fort Worth ISD. Former teacher, principal and Crowley ISD school board member.', since: 'June 2025', term: 'First', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [s('City of Fort Worth, Mia Hall', 'https://www.fortworthtexas.gov/government/elected-officials/mia-hall'), FWOFF, FWCH] },
  'Macy Hill': { before: 'Ran an advising business for charities and donors.', since: 'May 2023', term: 'Second', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWJOBS, FWOFF, FWCH] },
  Nettles: { before: 'Pastor. Owner of an after-school child care center.', since: 'June 2021', term: 'Third', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWJOBS, FWOFF, FWCH] },
  Beck: { before: 'Attorney and military veteran.', since: 'June 2021', term: 'Third', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWOFF, FWCH] },
  Jamieson: { before: 'Business owner.', since: 'May 2026', term: 'Finishing another member’s', ends: 'May 2027', left: 'No limit', note: 'Won a special election for the seat Alan Blaylock left. It is on the ballot again in May 2027. Fort Worth has no term limits.', sources: [s('KERA, March 2026', 'https://www.keranews.org/elections-2026/2026-03-09/with-filing-closed-two-candidates-seek-fort-worth-city-council-district-10-seat'), FWOFF, FWCH] },
  'Jeanette Martinez': { before: 'Executive administrator for a Tarrant County commissioner.', since: 'June 2023', term: 'Second', ends: 'May 2027', left: 'No limit', note: 'The seat is on the ballot in May 2027. Fort Worth has no term limits.', sources: [FWJOBS, FWOFF, FWCH] },

  Villalobos: { before: 'Attorney. City commissioner for three years before becoming mayor.', since: 'June 2021', term: 'Second', ends: 'May 2029', left: '1', note: 'Can run for one more four-year term. Time as a commissioner does not count toward the limit for mayor.', sources: [s('McAllen Chamber of Commerce, 2021', 'https://mcallenchamber.com/news/people-you-should-know-mayor-javier-villalobos-city-commissioner-district-1-tony-aguirre-city-commissioner-district-6-pepe-cabeza-de-vaca/'), MCAL, MCAC] },
  Aguirre: { before: 'Business owner. Served about 27 years on the city’s public utility board.', since: '2021', term: 'Second', ends: 'May 2029', left: '1', note: 'Can run for one more four-year term.', sources: [s('McAllen Chamber of Commerce, 2021', 'https://mcallenchamber.com/news/people-you-should-know-mayor-javier-villalobos-city-commissioner-district-1-tony-aguirre-city-commissioner-district-6-pepe-cabeza-de-vaca/'), MC25, MCAL, MCAC] },
  Zamora: { before: 'Prosecutor for the Hidalgo County District Attorney for 23 years. Part owner of Zamora’s Restaurant.', since: '2017', term: 'Third', ends: 'May 2029', left: '0', note: 'In the third term, which is the limit for commissioners.', sources: [s('The Monitor, Jan. 2021', 'https://myrgv.com/local-news/2021/01/25/mcallen-district-2-commissioner-to-seek-reelection/'), MCAL, MCAC] },
  Rios: { before: 'Educator for 33 years, most of them as a La Joya ISD administrator, then a real estate agent.', since: 'May 2025', term: 'First', ends: 'May 2029', left: '2', note: 'Can run for two more four-year terms.', sources: [MC25, MCAL, MCAC] },
  'Rudy Castillo': { before: 'Business owner. His companies include a used clothing store and a western boot shop.', since: 'March 2022', term: 'First full', ends: 'May 2027', left: '2', note: 'Can run for two more four-year terms. First won a special election to finish another member’s term, which does not count toward the limit.', sources: [s('McAllen Chamber of Commerce, 2023', 'https://mcallenchamber.com/news/mcallen-chamber-medc-to-host-city-commissioner-panel/'), s('The Monitor, March 2022', 'https://myrgv.com/local-news/2022/03/15/new-district-4-mcallen-commissioner-takes-office/'), MCAL, MCAC] },
  Fallek: { before: 'Attorney and real estate developer. Former chair of the city’s planning board.', since: 'May 2026', term: 'Finishing another member’s', ends: 'May 2027', left: '3', note: 'Won a special election for the seat Seby Haddad left. Finishing someone else’s term does not count toward the limit, so three full terms are still allowed.', sources: [s('The Monitor, May 2026', 'https://myrgv.com/local-news/2026/05/09/fallek-set-to-inherit-mcallens-most-watched-district/'), s('The Monitor, Jan. 2021', 'https://myrgv.com/local-news/2021/01/16/mcallen-mayoral-race-begins-to-crowd/'), MCAL, MCAC] },
  'Cabeza de Vaca': { before: 'Assistant chief of staff for a Hidalgo County commissioner.', since: '2021', term: 'First full', ends: 'May 2027', left: '2', note: 'Can run for two more four-year terms. First finished another member’s term, which does not count toward the limit.', sources: [s('The Monitor, Jan. 2023', 'https://myrgv.com/local-news/2023/01/20/mcallen-commissioners-announce-reelection-bids/'), MCAL, MCAC] },

  Cowen: { before: 'Customs broker and president of Cowen Group. City commissioner for four years before becoming mayor.', since: 'May 2023', term: 'First', ends: 'May 2027', left: '1', note: 'Can run for one more four-year term. Time as mayor is counted separately from time as a commissioner.', sources: [bro('2566/Mayor'), BROC] },
  'Bryan Martinez': { before: 'Owner of Influex, a marketing company.', since: '2023', term: 'First', ends: 'May 2027', left: '1', note: 'Can run for one more four-year term.', sources: [bro('2563/District-1'), BROC] },
  Macias: { before: 'Licensed professional counselor.', since: '2023', term: 'First', ends: 'May 2027', left: '1', note: 'Can run for one more four-year term.', sources: [bro('2559/District-2'), BROC] },
  'De León': { before: 'Supervisor with U.S. Customs and Border Protection.', since: 'May 2025', term: 'First', ends: 'May 2029', left: '1', note: 'Can run for one more four-year term.', sources: [bro('2564/District-3'), BROC] },
  Cardenas: { before: 'Worked in business administration and account management.', since: 'June 2021', term: 'Second', ends: 'May 2029', left: '0', note: 'In the second term, which is the lifetime limit for commissioners.', sources: [bro('2565/District-4'), BROC] },
  Villarreal: { before: 'School athletic director and head football coach. Restaurant owner.', since: 'July 2023', term: 'First', ends: 'May 2027', left: '1', note: 'Can run for one more four-year term.', sources: [bro('2561/At-Large-A'), BROC] },
  Galonsky: { before: 'Attorney. Held the District 1 seat from 2019 to 2023.', since: 'June 2025', term: 'Second', ends: '2029', left: '0', note: 'In the second term as a commissioner, which is the lifetime limit. The first was for District 1.', sources: [bro('2562/At-Large-B'), s('BTX Today, the city’s news site', 'https://btxtoday.com/brownsville-city-commission/commissioner-nurith-galonsky/'), BROC] },

  Blong: { before: 'Co-owner of an oil and gas services company. Council member for three years before becoming mayor.', since: 'Jan. 2023', term: 'Second', ends: 'Jan. 2029', left: 'Unclear', unsure: true, note: 'It’s unclear if another term is allowed. The limit is three terms in a row. This is the second as mayor, but the third in a row counting the one on council, and the charter does not say whether those are counted together.', sources: [MID26, s('NewsWest 9, Jan. 2020', 'https://www.newswest9.com/article/news/local/as-seen-on-tv/midland-city-council-members/513-d1025e76-b8d5-4512-ba95-ca8864e0e3dc')] },
  Stubbs: { before: 'Mechanical engineer. President of Air Compressor Solutions in Odessa.', since: 'Jan. 2025', term: 'First', ends: 'Jan. 2028', left: '2', note: 'Can run for two more three-year terms in a row.', sources: [mid(203), MID25] },
  Norman: { before: 'Football coach. Co-founded an athletic training company for kids.', since: 'Jan. 2020', term: 'Second full', ends: 'Jan. 2028', left: 'Unclear', unsure: true, note: 'It’s unclear if another term is allowed. The limit is three three-year terms in a row. First won a special election in 2019 for a shorter term, then full terms in 2021 and 2024. By this site’s reading, the short one does not count, so one more would be allowed.', sources: [mid(11), MID25] },
  Ladd: { before: 'Attorney. Former staff member for a U.S. senator and a state representative.', since: 'Jan. 2020', term: 'Third', ends: 'Jan. 2029', left: '0', note: 'In the third term in a row, which is the limit.', sources: [mid(7), MID26] },
  'Stretcher Burkes': { before: 'Has a degree in human resources from Texas A&M. The city’s biography does not list a job.', since: 'Jan. 2023', term: 'Second', ends: 'Jan. 2029', left: '1', note: 'Can run for one more three-year term in a row.', sources: [mid(14), MID26] },
  Poole: { before: 'Worked in banking and in oil and gas.', since: 'Jan. 2022', term: 'Second', ends: 'Jan. 2028', left: '1', note: 'Can run for one more three-year term in a row.', sources: [s('NewsWest 9, July 2019', 'https://www.newswest9.com/article/news/third-candidate-joins-race-for-midland-city-council-district-3/513-15f9cf3e-45ca-4d9e-baea-6e3f19416370'), MID25] },
  Burkholder: { before: 'Worked in retail, then oil and gas. Runs his family’s ranch company. Served on the planning and zoning board.', since: 'Jan. 2025', term: 'First', ends: 'Jan. 2028', left: '2', note: 'Can run for two more three-year terms in a row.', sources: [mid(204), MID25] },

  Hendrick: { before: 'Trial attorney and mediator.', since: 'Nov. 2024', term: 'First', ends: 'Nov. 2028', left: '1', note: 'Can run for one more four-year term. The limit is eight years as mayor.', sources: [ode(226), s('Odessa American, Nov. 2024', 'https://www.oaoa.com/local-news/packed-house-welcomes-new-city-council/')] },
  Mitchell: { before: 'Owner of Ed and Tom’s barbecue restaurant.', since: 'Nov. 2024', term: 'First', ends: 'Nov. 2028', left: '1', note: 'Can run for one more four-year term.', sources: [ode(228), OD24] },
  Thompson: { before: 'Ran an insurance consulting business until he retired in 2013.', since: 'Nov. 2020', term: 'Second', ends: 'Nov. 2028', left: '0', note: 'Reaches the eight-year limit for council members in 2028. Time as mayor is counted separately.', sources: [ode(92), OD24] },
  Pierce: { before: 'Plumber for more than 50 years.', since: 'Nov. 2026', term: 'First', ends: 'Nov. 2030', left: '1', note: 'Can run for one more four-year term.', sources: [s('KMID, Nov. 2026', 'https://www.yourbasin.com/news/your-local-election-hq/richard-pierce-odessa-district-3/'), OD26] },
  Kennedy: { before: 'Special education teacher and Army veteran.', since: 'Nov. 2026', term: 'First', ends: 'Nov. 2030', left: '1', note: 'Can run for one more four-year term. No one ran against him in 2026.', sources: [s('Odessa American, July 2026', 'https://www.oaoa.com/local-news/dallas-kennedy-wants-council-seat/'), OD26] },
  Hanie: { before: 'Business development and industrial sales.', since: 'Nov. 2022', term: 'Second', ends: 'Nov. 2030', left: '0', note: 'Reaches the eight-year limit for council members in 2030. Time as mayor is counted separately.', sources: [ode(172), OD26] },
  Stoker: { before: 'Executive director of Meals on Wheels Odessa when elected.', since: 'Nov. 2024', term: 'First', ends: 'Nov. 2028', left: '1', note: 'Can run for one more four-year term.', sources: [ode(227), OD24] },
}

export const LIMITS: Record<City, { text: string; sources: Source[] }> = {
  Houston: {
    text: 'Members can win two four-year terms in the same office. Council member, mayor and city controller are separate offices. Finishing someone else’s term counts only if it lasts at least half the term. Where it’s unclear how a term counts, the page says so.',
    sources: [HOUC],
  },
  'San Antonio': {
    text: 'Members can serve eight years. Terms used to be two years long. Voters made them four years in 2024, and terms already served still count. Time as mayor is counted separately. Council later moved the next election to November 2029, with the new term starting that December.',
    sources: [s('City charter, Section 20', 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH_ARTIIIMUEL'), s('Resolution 2025-12-18-0048R', 'https://webapp9.sanantonio.gov/FileNetArchive/%7BA027EB9B-0000-C018-91BB-3CCD6A98BCA1%7D/%7BA027EB9B-0000-C018-91BB-3CCD6A98BCA1%7D.pdf')],
  },
  'Fort Worth': {
    text: 'There are no term limits. Every seat, the mayor’s included, is up for election every two years. The next election is in May 2027.',
    sources: [FWCH],
  },
  McAllen: {
    text: 'Members can win three four-year terms. Time as a commissioner and time as mayor are counted separately. Finishing someone else’s term does not count.',
    sources: [MCAC],
  },
  Brownsville: {
    text: 'Members can win two four-year terms as a commissioner and two as mayor, in a lifetime. All commissioner seats count together, so moving to a different one does not restart the clock.',
    sources: [BROC],
  },
  Midland: {
    text: 'Members can win three three-year terms in a row. The charter does not say whether time on council counts toward time as mayor.',
    sources: [s('Midland city charter', 'https://www.midlandtexas.gov/DocumentCenter/View/201/City-of-Midland-Charter')],
  },
  Odessa: {
    text: 'Members can serve eight years on council and eight years as mayor, counted separately. Terms are four years. In November 2026, voters also said that time spent filling in for someone who left may not count.',
    sources: [s('Odessa city charter, Article V', 'https://ecode360.com/39848739'), s('Odessa charter propositions, Nov. 2026', 'https://www.odessa-tx.gov/DocumentCenter/View/22045'), s('Odessa council minutes, Nov. 17, 2026, official vote count (find the date in the list)', 'https://docspublished.io/cityofodessa')],
  },
  Austin: {
    text: 'Members can win two four-year terms in a row. To run for a third, they need signatures from 5% of the voters they represent. Finishing more than two years of someone else’s term counts as one. Where it’s unclear how a term counts, the page says so.',
    sources: [s('City charter, Article II, Section 5', 'https://library.municode.com/tx/austin/codes/code_of_ordinances?nodeId=CH_ARTIITHCO'), s('KUT, Aug. 2026', 'https://www.kut.org/austin/2026-08-20/austin-tx-paige-ellis-third-term-district-8-city-council')],
  },
}
