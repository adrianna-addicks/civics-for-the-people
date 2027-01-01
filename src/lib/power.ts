import { slug, type City, type Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })
export const STAFF = s('San Antonio charter, Articles III to V', 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH_ARTIIIMUEL')
export const CODE = s('San Antonio charter, Article II, City Council', 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH_ARTIICICO')
const AUG26 = s('Austin charter draft, July 2026', 'https://services.austintexas.gov/edims/document.cfm?id=478217')
export const ATX2 = s('Austin charter, Article II, The Council', 'https://library.municode.com/tx/austin/codes/code_of_ordinances?nodeId=CH_ARTIITHCO')
export const ATX5 = s('Austin charter, Article V, city manager', 'https://library.municode.com/tx/austin/codes/code_of_ordinances?nodeId=CH_ARTVADOR_S1THMA')
export const ATX = s('Austin charter text, 2023 city copy', 'https://services.austintexas.gov/edims/document.cfm?id=426975')
const FOX = s('Fox 7 Austin, Nov. 2026', 'https://www.fox7austin.com/news/2026-election-which-city-austin-propositions-passed-failed')
const CLERK = s('Austin City Clerk, History of Council', 'https://www.austintexas.gov/clerk/programs/history-council')
const LIBRARY = s('Austin Public Library, city records guide', 'https://library.austintexas.gov/library/2022-04/City-of-Austin-Records.pdf')
const COURT = s('Overton v. City of Austin, federal appeals court, 1989', 'https://law.resource.org/pub/us/case/reporter/F2/871/871.F2d.529.87-1805.html')
const STATESMAN = s('Austin American-Statesman archive', 'https://www.statesman.com/story/news/local/2018/08/08/from-the-archives-austin-faces-ghost-of-racial-history-in-city-council-contest/9977124007/')
const TSHA = 'https://www.tshaonline.org/'
const TEJANO = s('Texas State Historical Association, Tejano politics', TSHA + 'handbook/entries/tejano-politics')
const COFFEE = s('Antonio Coffee, citing the Béxar Archives', 'https://theantoniocoffee.com/2020/04/governors-and-the-cabildo-clash-in-spanish-san-antonio/')
const ALCALDES = s('City of San Antonio, mayors and alcaldes', 'https://www.sa.gov/Directory/Departments/OCC/Archives-Records/History/Mayors')
const MYSA = s('MySA, 2015', 'https://www.mysanantonio.com/opinion/commentary/article/Bumpy-road-to-city-s-current-form-of-government-6223668.php')
const CI21 = s('Community Impact, May 2021', 'https://communityimpact.com/austin/central-austin/city-county/2021/05/01/austin-may-1-election-see-the-results-from-all-eight-propositions/')

/** Where the two charters part ways. */
export const DIFFER: { group: string; rows: [question: string, sa: string, austin: string][] }[] = [
  { group: 'Your district and your vote', rows: [
    ['Who draws the districts?', 'Council draws its own.', 'A commission of residents. Council can’t change its map.'],
    ['What if a seat opens up early?', 'With more than 120 days left, there is a special election, one held just to fill the seat. Council can name someone to fill in until then. With less time left, council picks.', 'There is a special election, one held just to fill the seat. If a regular election is within 90 days, the seat waits, unless more than one is empty.'],
    ['How long can someone serve?', 'Two full four-year terms, for life. Members re-elected in 2025 after serving two-year terms can serve eight years in all. Time as mayor counts separately.', 'Two four-year terms in a row. A third takes signatures from 5% of the voters they represent. Time as mayor counts separately.'],
  ] },
  { group: 'The city manager', rows: [
    ['Who hires the city manager?', 'Council. It takes at least 67%, which is 8 of 11 votes.', 'Council, with 6 of 11 votes.'],
    ['Who fires the city manager?', 'Council, with 6 of 11 votes. The manager can ask for a public hearing first.', 'Council, with 6 of 11 votes. After six months on the job, the manager can demand a hearing first.'],
    ['Can a council member become city manager?', 'Never, even after leaving council.', 'Not until two years after their term ends.'],
  ] },
  { group: 'Other jobs and meetings', rows: [
    ['Who picks the city attorney?', 'The city manager recommends someone, and council confirms. The city manager can fire the attorney after getting council’s advice.', 'Council. Voters moved this choice from the city manager to council in November 2026.'],
    ['Who can fire the city auditor, who checks how the city spends and works?', 'Council, with 6 of 11 votes, at any time.', 'Council, with 6 of 11 votes, every five years. Sooner takes three-fourths, which is 9 of 11.'],
    ['Who can call a special meeting?', 'The mayor, the city manager or any three council members.', 'The mayor or any two council members.'],
  ] },
]

export interface Moment { year: string; head: string; text: string; sources: Source[] }

/** The two cities whose histories are written so far. */
export const TIMED = ['San Antonio', 'Austin'] as const
export type Timed = (typeof TIMED)[number]
export const isTimed = (c: City | null): c is Timed => TIMED.some((x) => x === c)

export const HISTORY: Record<Timed, Moment[]> = {
  'San Antonio': [
    { year: '1731', head: 'Texas’s first city government', text: 'Families from the Canary Islands settle San Fernando de Béxar, now San Antonio. On orders from Spain, the local captain appoints a council, called a cabildo. All of its first members are Canary Islanders. The council picks Juan Leal Goraz as alcalde, part mayor and part judge.', sources: [s('Texas State Historical Association', TSHA + 'handbook/entries/canary-islanders'), s('UTSA Institute of Texan Cultures', 'https://rrpress.utsa.edu/server/api/core/bitstreams/0de5f9de-9f2c-403f-bc83-51dd692ba1c7/content')] },
    { year: '1772', head: 'Council says no to the governor', text: 'Governor Ripperda orders council members to help rebuild the jail and barracks. They refuse, and he suspends them. In 1773 the viceroy, Spain’s top official in Mexico, puts them back. When a later governor makes a similar demand in 1785, he jails them, and that time the council loses.', sources: [COFFEE] },
    { year: '1790', head: 'A disputed election', text: 'Members had voted for their own successors, and three were set to keep their seats. Governor Pacheco throws out the result, fines them and orders a new election. They refuse, and in January 1791 two members leave for Mexico to appeal. No record of the ruling has turned up, but both are on council again in 1792.', sources: [COFFEE] },
    { year: '1811', head: 'Revolt, then a junta', text: 'The town’s alcaldes, worried about losing their troops, back a retired captain, Juan Bautista de las Casas. He arrests the governor in January. In March, leading residents elect a 12-member junta, or ruling group, arrest Casas and return the town to Spain. The town is raised to the rank of city.', sources: [s('Texas State Historical Association, Casas Revolt', TSHA + 'handbook/entries/casas-revolt'), s('Juan Zambrano', TSHA + 'handbook/entries/zambrano-juan-jose-manuel-vicente'), s('San Fernando de Béxar', TSHA + 'handbook/entries/san-fernando-de-bexar')] },
    { year: '1820', head: 'Council seats go to a vote', text: 'San Antonio remakes its council to follow a new Spanish constitution. It ends lifetime seats and calls for elections. Only a small share of men can vote.', sources: [s('Texas State Historical Association, ayuntamientos', TSHA + 'handbook/entries/ayuntamiento'), s('Texas State University library', 'https://digital.library.txst.edu/server/api/core/bitstreams/e0be5c1a-f217-4eba-ab94-834401f2bc36/content')] },
    { year: '1827', head: 'Mexico’s rules', text: 'Under Mexico, the council is called an ayuntamiento. A new state constitution says the alcalde must change every year, along with half the council. Members must be able to read and write and must have lived in the area three years.', sources: [s('Constitution of Coahuila and Texas, 1827', 'https://tarlton.law.utexas.edu/constitutions/coahuila-texas-1827-eng/title-2-executive-power')] },
    { year: '1834', head: 'Juan Seguín leads', text: 'Juan Seguín serves as alcalde. He goes on to fight for Texas independence and returns as mayor in 1841.', sources: [ALCALDES, s('Texas State Library', 'https://www.tsl.texas.gov/treasures/giants/seguin/seguin-01')] },
    { year: '1837', head: 'A mayor and council', text: 'San Antonio becomes a city of the Republic of Texas, and John W. Smith is its first mayor. Most members of the first council are Mexican American. A mayor and council run the city for the next 77 years.', sources: [TEJANO, MYSA, ALCALDES, s('City financial report, 2023', 'https://sanantonio.gov/Portals/0/Files/Finance/FY2023-AnnualComprehensiveFinancialReport.pdf')] },
    { year: '1842', head: 'Mayor Seguín is forced out', text: 'Rivals accuse Mayor Seguín of siding with Mexico. He resigns in April and flees with his family. San Antonio does not have another Mexican American mayor for 139 years.', sources: [s('Texas State Library', 'https://www.tsl.texas.gov/treasures/giants/seguin/somervell-houston-1.html'), s('KSAT, 2021', 'https://ksat.com/news/local/2021/04/08/did-you-know-the-first-city-council-in-texas-was-created-in-san-antonio')] },
    { year: '1845', head: 'Mexican Americans lose their majority', text: 'By 1845, Mexican Americans no longer hold most council seats. Of the 541 aldermen, or council members, who serve from 1837 to 1904, 92 are Mexican American, and all but seven of those serve before 1867. That does not start to change much until the 1950s.', sources: [TEJANO] },
    { year: '1915', head: 'Commissioners take over', text: 'The city switches to a commission. It lasts until 1951.', sources: [MYSA] },
    { year: '1951', head: 'Voters hire a manager', text: 'Voters approve today’s charter by about 2 to 1. Nine council members, all elected citywide, pick the mayor from among themselves and hire a city manager.', sources: [MYSA] },
    { year: '1954', head: 'Recall and turnover', text: 'The mayor fires the second city manager in two years. Facing recall petitions, he and other members resign. Over about two years, six people are appointed to council without being elected.', sources: [MYSA] },
    { year: '1955', head: 'One group wins control', text: 'The Good Government League, backed by business leaders, wins the council elections and holds a majority until 1975. Henry B. Gonzalez wins on his own, without its support.', sources: [MYSA] },
    { year: '1963', head: 'Lila Cockrell joins', text: 'The League asks Lila Cockrell to be its first woman candidate for council. She serves about a decade.', sources: [s('Texas Public Radio, 2019', 'https://www.tpr.org/news/2019-08-29/friends-and-family-say-goodbye-to-lila-cockrell-san-antonios-first-woman-mayor'), s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1975', head: 'Voters pick the mayor', text: 'Lila Cockrell becomes the first mayor chosen directly by voters under this charter, and the first woman to hold the job. The charter change took effect with that April’s election. The League loses its majority and closes a year later.', sources: [CODE, s('San Antonio Report, 2020', 'https://sanantonioreport.org/from-one-pioneer-to-another-henry-cisneros-tribute-to-lila-cockrell/'), MYSA] },
    { year: '1977', head: 'Ten districts', text: 'Under pressure from the U.S. Justice Department, voters replace citywide seats with 10 districts and a citywide mayor. That year’s election puts five Hispanic members and one Black member on council.', sources: [MYSA, s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1981', head: 'Mayor Cisneros', text: 'Henry Cisneros takes office as the first Mexican American mayor since Juan Seguín.', sources: [ALCALDES, s('KSAT, 2021', 'https://ksat.com/news/local/2021/04/08/did-you-know-the-first-city-council-in-texas-was-created-in-san-antonio')] },
    { year: '1991', head: 'Strict term limits', text: 'Voters limit members to two two-year terms in a lifetime.', sources: [MYSA] },
    { year: '2008', head: 'Limits loosen', text: 'Voters raise the limit to four two-year terms.', sources: [MYSA] },
    { year: '2018', head: 'Voters cap the manager', text: 'After a push by the firefighters’ union, voters limit the city manager’s pay and set an eight-year limit on the job.', sources: [s('San Antonio Report, 2024', 'https://sanantonioreport.org/san-antonio-city-charter-guide-2024-vote-election/')] },
    { year: '2024', head: 'The caps come off', text: 'Voters undo the 2018 limits, raise council pay, and change terms from two years to four. The rule that hiring a manager takes 67% of council stays.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments')] },
    { year: '2025', head: 'Elections move to November', text: 'Mayor Jones and the first council with four-year terms take office in June. In December, council votes 6–5 to move city elections from May to November, starting in 2029.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments'), s('This site’s vote page', '/decisions/sa-2025-12-18-elections')] },
  ],
  Austin: [
    { year: '1839', head: 'A mayor and eight aldermen', text: 'The Republic of Texas creates the city. Voters first elect a mayor and eight aldermen, an old word for council members, in January 1840. The number of aldermen later grows to as many as 20.', sources: [CLERK, s('City of Austin structure study', 'https://services.austintexas.gov/edims/document.cfm?id=224455')] },
    { year: '1868', head: 'Appointed, not elected', text: 'After the Civil War, the military names the aldermen from 1868 to 1870. The governor appoints them for 1871 and 1872.', sources: [CLERK] },
    { year: '1871', head: 'Austin’s first Black members', text: 'Henry Green Madison, appointed in 1871, is the first Black member. William G. Wilson, chosen in 1883, is the first one elected.', sources: [s('Austin Chronicle', 'https://www.austinchronicle.com/news/honoring-the-first-african-american-council-member-11770310/'), s('Austin Monitor, 2020', 'https://austinmonitor.com/stories/2020/06/former-council-member-berl-handcox-who-broke-the-color-barrier-dies-at-88/')] },
    { year: '1909', head: 'Wards disappear', text: 'A five-person commission replaces the aldermen, who had come from the city’s wards. Everyone is now elected citywide, and each member runs a city department.', sources: [LIBRARY, CLERK] },
    { year: '1924', head: 'Voters hire a manager', text: 'By a narrow vote, Austin chooses a council and city manager. It takes effect in 1926. The five members pick the mayor.', sources: [s('City of Austin resolution, 2014', 'https://services.austintexas.gov/edims/document.cfm?id=218839'), LIBRARY, CLERK] },
    { year: '1953', head: 'Seats get numbers', text: 'Candidates must now run for a numbered seat and win more than half the vote. Two years earlier, Arthur DeWitty, who led the local NAACP, had finished eighth in a race for five seats. Some writers say his run prompted the change. A federal appeals court let stand a finding that it was not meant to discriminate.', sources: [COURT, s('Texas Monthly', 'https://www.texasmonthly.com/news-politics/what-nobody-says-about-austin/')] },
    { year: '1971', head: 'Voters pick the mayor', text: 'Voters choose the mayor directly again, along with six council members. Berl Handcox becomes the first Black member since Austin hired a city manager.', sources: [CLERK, LIBRARY, s('Austin Chronicle', 'https://www.austinchronicle.com/news/honoring-the-first-african-american-council-member-11770310/')] },
    { year: '1975', head: 'The “gentlemen’s agreement”', text: 'John Treviño becomes the first Hispanic member. For decades, an unwritten deal is said to hold one seat for a Black member and one for a Hispanic member. People who were there disagree on who made it, and former Mayor Roy Butler said there was no deal. In 1989 a federal appeals court found no agreement that minority candidates could win only those two seats.', sources: [STATESMAN, s('KUT', 'https://www.kut.org/post/hispanic-leaders-call-change-gentlemens-agreement-just-not-yet'), COURT] },
    { year: '2012', head: 'Ten districts win', text: 'Voters approve 10 districts plus a citywide mayor, known as 10-1. A commission of residents, not council, draws the lines. Voters had turned down district plans several times before.', sources: [ATX2, CLERK, COURT] },
    { year: '2015', head: 'The first district council', text: 'Eleven members take office in January. Austin’s members answer to separate parts of the city for the first time since the wards ended in 1909.', sources: [CLERK, LIBRARY] },
    { year: '2021', head: 'Voters keep the city manager', text: 'About 86% of voters reject a plan to drop the city manager and give the mayor that power, plus a veto. They also turn down an 11th district, and move mayor’s races to presidential election years.', sources: [CI21, s('KUT, May 2021', 'https://www.kut.org/politics/2021-05-01/may-2021-election-results-austins-eight-propositions')] },
    { year: '2026', head: 'Council picks the city attorney', text: 'Voters let council, not the city manager, pick the city attorney. They also move votes on resident petitions to November of even-numbered years, and keep the rule that council meets every week.', sources: [FOX] },
  ],
}

export const EVERYONE: Record<Timed, Source[]> = {
  'San Antonio': [ALCALDES, s('City of San Antonio, elected officials', 'https://www.sa.gov/Directory/Departments/OCC/Archives-Records/History/Elected-Officials')],
  Austin: [CLERK, s('Austin City Clerk, History of Mayors', 'https://www.austintexas.gov/clerk/programs/history-mayors')],
}
const CANVASS = s('Austin council transcript, official 2026 vote count', 'https://services.austintexas.gov/edims/document.cfm?id=485664')
export const DIFFER_SOURCES = [CODE, STAFF, ATX2, ATX5, ATX, AUG26, s('Austin charter election ordinance, Aug. 2026', 'https://services.austintexas.gov/edims/document.cfm?id=478849'), CANVASS]
export const SHELVED = s('Community Impact, Oct. 2026', 'https://communityimpact.com/east-austin/election/what-austin-voters-need-to-know-about-10-ballot-propositions-from-bonds-to-charter-changes/')
export const CHARTERS: Record<City, string> = { Houston: 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH', Dallas: 'https://codelibrary.amlegal.com/codes/dallas/latest/dallas_tx/0-0-0-49893', 'Fort Worth': 'https://codelibrary.amlegal.com/codes/ftworth/latest/ftworth_tx/0-0-0-8', 'El Paso': 'https://library.municode.com/tx/el_paso/codes/code_of_ordinances?nodeId=CH', 'Corpus Christi': 'https://library.municode.com/tx/corpus_christi/codes/code_of_ordinances?nodeId=PTIC', Laredo: 'https://www.cityoflaredo.com/home/showdocument?id=17662&t=638702937649856554', McAllen: 'https://ecode360.com/43386347', Brownsville: 'https://library.municode.com/tx/brownsville/codes/code_of_ordinances?nodeId=PTICH', Midland: 'https://www.midlandtexas.gov/DocumentCenter/View/201/City-of-Midland-Charter', Odessa: 'https://ecode360.com/39848739', Lubbock: 'https://ecode360.com/38879989', 'San Antonio': 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH', Austin: ATX2.url }

/** Timelines are grouped so nobody faces one long scroll. Each era starts at the year given. */
export const ERAS: Record<Timed, { from: string; start?: string; to: string; name: string }[]> = {
  'San Antonio': [
    { from: '1731', to: '1821', name: 'Under Spain' },
    { from: '1827', start: '1821', to: '1836', name: 'Under Mexico' },
    { from: '1837', to: '1951', name: 'Mayors, aldermen, commissioners' },
    { from: '1951', to: '1977', name: 'Everyone elected citywide' },
    { from: '1977', to: 'today', name: 'Ten districts' },
  ],
  Austin: [
    { from: '1839', to: '1909', name: 'Mayors and aldermen' },
    { from: '1909', to: '2015', name: 'Everyone elected citywide' },
    { from: '2012', start: '2015', to: 'today', name: 'Ten districts' },
  ],
}
export const erasOf = (city: Timed) => {
  const all = HISTORY[city]
  const at = ERAS[city].map((e) => all.findIndex((m) => m.year === e.from))
  return ERAS[city].map((e, i) => ({ ...e, id: `${slug(city)}-${e.from}`, moments: all.slice(at[i], at[i + 1]) }))
}

export const CHIEFS = s('State law on police and fire chiefs', 'https://texas.public.law/statutes/tex._local_gov\'t_code_section_143.013')
export const MAYOR_SOURCES = [
  s('State law on local disasters', 'https://codes.findlaw.com/tx/government-code/gov-t-sect-418-108/'),
  s('CPS Energy board', 'https://www.cpsenergy.com/trustees'),
  s('SAWS board, City of San Antonio', 'https://www.saspeakup.com/'),
  s('Wikipedia, mayors of San Antonio', 'https://en.wikipedia.org/wiki/List_of_mayors_of_San_Antonio'),
]

const HOU5 = s('Houston charter, Article V, elections', 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH_ARTVOFEL')
const HOU6 = s('Houston charter, Article VI, the mayor', 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH_ARTVITHMA')
const HOU7 = s('Houston charter, Article VII, City Council', 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH_ARTVIICICO')
const HOU7A = s('Houston charter, Article VII-a, recall', 'https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=CH_ARTVII-AREOF')
export const HOUSTON_SOURCES = [HOU5, HOU6, HOU7, HOU7A]
/** Houston has no city manager, so it gets its own answers. */
export const HOUSTON: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'The mayor', rows: [
    ['Who runs the city day to day?', 'The mayor. There is no city manager.'],
    ['Who picks the people who run departments?', 'The mayor picks them, and council has to approve. The mayor can fire them without asking council.'],
    ['Does the mayor vote?', 'Yes, once, like everyone else.'],
    ['Can the mayor veto?', 'No. The charter says so.'],
    ['Who writes the budget?', 'The mayor writes the first draft. Council can change it and has to pass it.'],
  ] },
  { group: 'Council', rows: [
    ['Who sits on council?', 'A mayor, 11 district members, and five members elected by the whole city. Districts go by letter, A to K.'],
    ['How many votes does it take to pass something?', 'More than half of the members there. With all 17, that is nine.'],
    ['Who decides what council votes on?', 'Mostly the mayor. Since 2023, any three members can add an item in writing.'],
    ['Can council give orders to city staff?', 'No. Members have to go through the mayor.'],
    ['Can council remove the mayor?', 'Yes, for misconduct or neglect, after a public hearing. It takes two-thirds of council members.'],
  ] },
  { group: 'Your vote', rows: [
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff.'],
    ['How long can someone serve?', 'Two four-year terms in the same office. Part of someone else’s term counts only if it is at least half.'],
    ['Can voters remove a member early?', 'Yes, with enough signatures. The number is 25% of the votes cast in the last mayor’s race, counted in that member’s district or citywide.'],
    ['Who watches the money?', 'A city controller, elected separately by the whole city.'],
  ] },
]

const dalc = (label: string, page: string) => s(label, `https://codelibrary.amlegal.com/codes/dallas/latest/dallas_tx/${page}`)
export const DALLAS_SOURCES = [dalc('Dallas charter, Chapter III, City Council', '0-0-0-50032'), dalc('Chapter III, meetings and duties', '0-0-0-50063'), dalc('Chapter IV, elections', '0-0-0-50114'), dalc('Chapter V, recall', '0-0-0-50171'), dalc('Chapter VI, the city manager', '0-0-0-50182'), s('Dallas council rules, Aug. 2025', 'https://citysecretary2.dallascityhall.com/pdf/City_Council_Rules082725.pdf'), s('CultureMap Dallas, 2025 election results', 'https://dallas.culturemap.com/news/city-life/city-council-election-may-3/')]
export const DALLAS: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'A mayor elected by the whole city and 14 district members. That makes 15 votes.'],
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff. Two districts had one in 2025.'],
    ['How long can someone serve?', 'Four two-year terms for a district member. Two four-year terms for a mayor. After that, they can’t come back to the same job.'],
    ['Can voters remove a member early?', 'Yes, with signatures from 15% of the voters who can vote for that seat. They have to be collected in 60 days.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, once, like everyone else. The exception is when council votes on someone the mayor picked for a job.'],
    ['Can the mayor veto?', 'No. The charter says so.'],
    ['What can only the mayor do?', 'Pick who sits on council’s committees and who leads them. The mayor can also take members off.'],
    ['What does the job pay?', '$60,000 a year, the same as every council member. Missing more than 10% of meetings cuts the pay.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager hired by council. Firing one takes two-thirds of council, or 10 votes.'],
    ['Who picks the people who run departments?', 'The city manager.'],
    ['Who writes the budget?', 'The city manager writes the first draft. Council has to pass it.'],
    ['How many members have to show up?', 'Nine.'],
    ['Who decides what council votes on?', 'If five members sign a form, the mayor has to put it on the agenda. A committee can ask too.'],
    ['When does it take more than half?', 'It takes 12 votes to change a city department, or to approve zoning that the planning commission or enough neighbors oppose.'],
    ['Who can call a special meeting?', 'The mayor, the city manager or any three council members.'],
  ] },
]
const CC1 = s('Corpus Christi charter, Article I, petitions', 'https://library.municode.com/tx/corpus_christi/codes/code_of_ordinances?nodeId=PTICH_ARTIHORUGO')
const CC2 = s('Corpus Christi charter, Article II, City Council', 'https://library.municode.com/tx/corpus_christi/codes/code_of_ordinances?nodeId=PTICH_ARTIICICO')
const CC3 = s('Corpus Christi charter, Article III, city manager', 'https://library.municode.com/tx/corpus_christi/codes/code_of_ordinances?nodeId=PTICH_ARTIIICIMA')
export const CORPUS_SOURCES = [CC2, CC3, CC1]
export const CORPUS: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'Five members from districts, three at-large members and a mayor. Everyone in the city votes for the mayor and the at-large seats.'],
    ['How does someone win?', 'The mayor and district members need more than half the votes, or there is a runoff. The top three at-large candidates win if each gets at least 12% of the vote. If not, those seats go to a runoff too.'],
    ['How long can someone serve?', 'Four two-year terms in a row on council, four as mayor, or six in all. Then they have to sit out six years.'],
    ['Can voters remove someone early?', 'Yes. It takes signatures from 10% of the voters who elect that seat. It can’t start in the first four months of a term or the last four before an election.'],
    ['Can voters write a law?', 'Yes, with signatures from 5% of the city’s voters. They can also try to undo a law, but they have to start within 10 days. Budgets, taxes and contracts are off limits.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, on everything, with one vote like everyone else.'],
    ['Can the mayor veto?', 'Yes, in writing, within seven days. A majority of council can undo it. If they don’t, the item can’t come back for six months unless the mayor agrees.'],
    ['Can council remove the mayor?', 'Yes, or any other member, after a public hearing. It takes a majority of everyone else on council, which is five of eight. Council can also suspend someone for up to 30 days.'],
    ['What does the job pay?', 'The charter sets it at $9,000 a year for the mayor and $6,000 for council members.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager. A majority of all of council can fire the manager.'],
    ['Who writes the budget?', 'The city manager, and council votes on it.'],
    ['How many members have to show up?', 'Five of nine.'],
    ['How many yes votes does it take?', 'Five for a law or a resolution, no matter how many people are there. So a 4–4 vote fails.'],
    ['When does it take more?', 'Six votes to spend money outside the budget, sign contracts or rezone land from 30 days before an election until the new council takes over. Tax rates also need 60%, which is six.'],
    ['How does an ordinance pass?', 'It has to pass at two regular meetings. In an emergency, once is enough, if the mayor or most of council asks in writing.'],
  ] },
]
export const LAREDO_SOURCES = [s('Laredo charter, as amended in 2024', 'https://www.cityoflaredo.com/home/showdocument?id=17662&t=638702937649856554'), s('Ballotpedia, 2024 vote to let the mayor vote', 'https://ballotpedia.org/City_elections_in_Laredo,_Texas_(2024)'), s('KGNS, Dec. 2026, council pay', 'https://www.kgns.tv/2026/12/08/laredo-council-directs-city-management-explain-pay-allowances-pensions/')]
export const LAREDO: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'Eight members, one per district, and a mayor elected by the whole city.'],
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff. The mayor’s race had one in December 2026.'],
    ['How long can someone serve?', 'Two four-year terms on council, and two as mayor.'],
    ['Can voters remove someone early?', 'Yes. It takes signatures from 10% of registered voters in the city or district, collected in six months. It can’t start in the first or last six months of a term.'],
    ['Can voters write a law?', 'Yes, with signatures from 10% of the city’s voters. They can also try to undo a law within 60 days.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, on everything. Before voters changed the charter in November 2024, it was only to break a tie.'],
    ['Can the mayor veto?', 'Yes, that night or at the next regular meeting. Five council members can undo it at the same meeting. The mayor can’t veto a vote to fire the city manager.'],
    ['What else can the mayor do?', 'Run the meetings, make motions and add items to the agenda. The mayor does not run city departments.'],
    ['What does the job pay?', 'A base of $75,000 a year. Council members get $50,000. Allowances can come on top, and in December 2026 council asked staff to explain the rules on them.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager. It takes five votes to hire one and six to fire one.'],
    ['Who writes the budget?', 'The city manager. If council does not pass one in time, last year’s budget stays in place.'],
    ['How many members have to show up?', 'Five, counting the mayor.'],
    ['How many yes votes does it take?', 'Five, no matter how many people are there. So a 4–2 vote fails.'],
    ['When does it take more?', 'Six votes to fire the city manager, city attorney or city secretary, or to confirm an associate judge.'],
    ['How does an ordinance pass?', 'It has to be introduced at one meeting and voted on at a later one.'],
  ] },
]
const epc = (label: string, node: string) => s(label, `https://library.municode.com/tx/el_paso/codes/code_of_ordinances?nodeId=${node}`)
export const EL_PASO_SOURCES = [epc('El Paso charter, Article II, elections', 'CH_ARTIINOEL'), epc('Article III, City Council', 'CH_ARTIIITHCO'), epc('Article IV, the mayor', 'CH_ARTIVTHMA'), epc('Article V, the city manager', 'CH_ARTVCIMA'), s('KVIA, Dec. 2026 runoff results', 'https://kvia.com/your-voice-your-vote/2026/12/12/el-paso-city-council-runoff-results/')]
export const EL_PASO: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'Eight members, one per district, and a mayor elected by the whole city.'],
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff. Three districts had one in December 2026.'],
    ['How long can someone serve?', 'Ten years in the same office, over a whole lifetime. Terms are four years.'],
    ['Can voters remove someone early?', 'Yes. It takes signatures equal to 20% of the votes cast in that person’s election, collected in 60 days. It can’t happen in the first six months or the last year of a term.'],
    ['Can voters write a law?', 'Yes. Signatures equal to 5% of the last city vote put an idea in front of council. If council says no, a second round of signatures puts it on the ballot.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Only to break a tie.'],
    ['Can the mayor veto?', 'Yes. It takes six of the eight members to undo one. The mayor can’t veto a vote to fire the city manager or city attorney.'],
    ['What else can the mayor do?', 'Run the meetings, propose laws and pick people for city boards, if council agrees.'],
    ['What does the job pay?', 'One and a half times what a council member makes. A member makes the county’s median household income, and it changes every year.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager. It takes a majority of the whole council to hire or fire one.'],
    ['Who writes the budget?', 'The city manager writes the first draft. Council has to pass it.'],
    ['How many members have to show up?', 'More than half of council, counting the mayor. That is five.'],
    ['Who decides what council votes on?', 'Any council member can introduce an ordinance, if the city clerk gets it in time.'],
    ['When does it take more?', 'Taxes, leases and land sales need a majority of the whole council, not only of those who show up. An emergency law needs everyone there to agree.'],
    ['Who can call a special meeting?', 'The mayor, or a majority of council.'],
  ] },
]
const fwc = (label: string, page: string) => s(label, `https://codelibrary.amlegal.com/codes/ftworth/latest/ftworth_tx/${page}`)
export const FORT_WORTH_SOURCES = [fwc('Fort Worth charter, Chapter III, City Council', '0-0-0-78'), fwc('Chapter IV, elections', '0-0-0-112'), fwc('Chapter V, the city manager', '0-0-0-133'), fwc('Chapter XIX, recall', '0-0-0-305'), fwc('Chapter XX, the initiative', '0-0-0-323'), s('Fort Worth council rules, 2025', 'https://www.fortworthtexas.gov/files/assets/public/v/1/city-secretary/documents/council-rules-amp-speaker-instructions/cc-rules-of-procedure-2025.pdf'), s('City of Fort Worth, election results, May 2026', 'https://www.fortworthtexas.gov/departments/citysecretary/elections/election-history')]
export const FORT_WORTH: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'A mayor and ten district members. Districts run from 2 to 11, because the charter gives number 1 to the mayor’s seat.'],
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff.'],
    ['How long can someone serve?', 'As long as voters keep electing them. Terms are two years, and there are no term limits.'],
    ['Can voters remove a member early?', 'Yes, with signatures from 20% of the voters who can vote for that seat.'],
    ['Can voters pass their own city law?', 'They can put one on the ballot with signatures from 20% of the city’s voters.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, once, like everyone else.'],
    ['Can the mayor veto?', 'No. The charter says so.'],
    ['What does the job pay?', '$60,000 a year, and $50,000 for council members. Voters approved it in May 2026. It had been $29,000 and $25,000.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager. Council hires that person and can remove them at any time, with a majority of the whole council.'],
    ['Who picks the people who run departments?', 'The city manager.'],
    ['Who writes the budget?', 'The city manager writes the first draft. Council has to pass it.'],
    ['How many members have to show up?', 'Two-thirds. With all 11 seats filled, that is eight.'],
    ['Who decides what council votes on?', 'The city manager prepares the agenda. If a third of council signs a proposal, it has to go on.'],
    ['Who can call a special meeting?', 'The mayor or any three council members.'],
  ] },
]
export const VALLEY_SOURCES = [s('McAllen city charter, Article 3', 'https://ecode360.com/43386347'), s('City of McAllen, City Commission', 'https://mcallen.net/departments/commission'), s('Brownsville charter, Article V', 'https://library.municode.com/tx/brownsville/codes/code_of_ordinances?nodeId=PTICH_ARTVADPR_S19INCO'), s('Brownsville draft minutes, Nov. 17, 2026, official vote count', 'https://brownsvilletx.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=6471,plainText=false)')]
/** McAllen and Brownsville, side by side. Both call council members commissioners. */
export const VALLEY: { group: string; rows: [question: string, mcallen: string, brownsville: string][] }[] = [
  { group: 'Your district and your vote', rows: [
    ['Who sits on the commission?', 'A mayor and six district commissioners.', 'A mayor, four district commissioners, and two elected by the whole city.'],
    ['How does someone win?', 'It takes more than half the votes. If no one gets that, there is a runoff.', 'It takes more than half the votes. If no one gets that, there is a runoff.'],
    ['How long can someone serve?', 'Three four-year terms as a commissioner and three as mayor. Finishing someone else’s term does not count.', 'Two four-year terms as a commissioner and two as mayor, over a lifetime.'],
    ['Can voters remove a member early?', 'Yes, since November 2024. It takes signatures from 10% of the voters in that commissioner’s district.', 'Yes, with signatures from 10% of the city’s voters.'],
    ['Can voters pass their own city law?', 'Yes, since November 2024. They can collect signatures to put one on the ballot.', 'Yes, since November 2026. It takes signatures from 10% of voters.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'The mayor can vote on everything, but often does not appear in the vote count.', 'Yes, once, like everyone else.'],
    ['Can the mayor veto?', 'Yes. Three-fourths of the commissioners can override it, which is five of six.', 'The charter does not give the mayor a veto.'],
    ['What does the job pay?', '$600 a year. Commissioners get $5 a meeting, for up to two meetings a month.', '$40,000 a year, and $25,000 for commissioners. In November 2026, voters raised it to $62,500 and $50,000, but only for people elected later.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who hires the city manager?', 'The commission. It can fire the officials it appoints at any time, without giving a reason.', 'The commission. It takes a majority vote and 30 days’ notice to remove one.'],
    ['Who picks the city attorney?', 'The commission. It also picks the police and fire chiefs.', 'The commission. The city manager picks the rest of the staff.'],
    ['How many votes does it take to pass something?', 'More than half of the members there and voting. Going against the planning board on zoning usually takes six of seven.', 'A new law or resolution takes four of seven, no matter how many show up. The minutes show one first vote carrying with three. Other items take more than half of those there.'],
    ['Who can call a special meeting?', 'The charter leaves this to the commission.', 'The mayor, the city manager or any two commissioners.'],
  ] },
]

const LUB4 = s('Lubbock charter, Article IV, petitions and recall', 'https://ecode360.com/38880039')
const LUB9 = s('Lubbock charter, Article IX, council and elections', 'https://ecode360.com/38880065')
const LUB10 = s('Lubbock charter, Article X, city manager', 'https://ecode360.com/38880097')
export const LUBBOCK_SOURCES = [LUB9, LUB10, LUB4]
export const LUBBOCK: { group: string; rows: [question: string, answer: string][] }[] = [
  { group: 'Your vote', rows: [
    ['Who sits on council?', 'Six members from districts and a mayor. Everyone in the city votes for the mayor.'],
    ['How does someone win?', 'With more than half the votes. If nobody gets that, the top two go to a runoff.'],
    ['How long can someone serve?', 'There’s no limit. The mayor’s term is two years and council terms are four. Elections are in May of even years, with about half of council up each time.'],
    ['What if someone leaves early?', 'The city holds a special election, and the winner finishes the term.'],
    ['Can voters remove someone early?', 'Yes. It takes signatures equal to 30% of the people who voted in that district’s last regular city election. Some of them have to say they voted for the person. They have to be collected in 30 days.'],
    ['Can voters write a law?', 'Yes. Five voters can start a petition. It takes signatures equal to 25% of the people who voted in the last regular city election, collected in 60 days. If council says no, they can make the city put it on the ballot.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, on everything, with one vote like everyone else.'],
    ['Can the mayor veto?', 'No. The charter doesn’t give the mayor a veto.'],
    ['Who can call a special meeting?', 'The mayor or the mayor pro tem. If they’re both away or say no, any two members can.'],
    ['What does the job pay?', 'The charter caps it at $900 a year for the mayor and $300 for council members.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who runs the city day to day?', 'A city manager. A majority of council can hire or fire the manager at any time.'],
    ['Who writes the budget?', 'The city manager, and council votes on it.'],
    ['Can council give orders to city staff?', 'No. They have to go through the city manager.'],
    ['How many members have to show up?', 'Four of seven.'],
    ['How many yes votes does it take?', 'Four, no matter how many people are there. So a 3–3 vote fails.'],
    ['When does it take more?', 'Six, for some zoning changes that neighbors or the planning commission are against. An emergency ordinance needs everyone.'],
    ['Can a member sit out a vote?', 'Only if the other six agree, and only one person at a time. Someone who won’t vote gets counted as a yes.'],
    ['How does an ordinance pass?', 'It has to pass at two meetings. In an emergency, once is enough, if everyone votes yes.'],
  ] },
]
/** Midland and Odessa, side by side. Both also hire a city manager to run the city. */
export const WEST: { group: string; rows: [question: string, midland: string, odessa: string][] }[] = [
  { group: 'Your district and your vote', rows: [
    ['Who sits on council?', 'A mayor, four district members, and two members elected by the whole city.', 'A mayor, five district members, and one member elected by the whole city.'],
    ['How does someone win?', 'The most votes wins, even if it is less than half. There are no runoffs.', 'It takes more than half the votes. If no one gets that, the top two face off again.'],
    ['How long is a term?', 'Three years.', 'Four years.'],
    ['How long can someone serve?', 'Three terms in a row.', 'Eight years on council and eight years as mayor, counted separately.'],
    ['Can voters remove a member early?', 'Yes, with signatures from 20% of the city’s voters. Half of those signing must swear they voted for that person.', 'Yes. In November 2026, voters lowered the number of signatures it takes. The new number has not been confirmed here.'],
  ] },
  { group: 'The mayor', rows: [
    ['Does the mayor vote?', 'Yes, once, like everyone else.', 'Yes, once, like everyone else.'],
    ['Can the mayor veto?', 'No. The charter says so.', 'No. The charter says so.'],
    ['What does the job pay?', 'Up to $75 a month. Council members get $10 a meeting, up to $25 a month.', 'It was capped at $100 a month. In November 2026, voters let council set pay up to $4,000 a month for the mayor and $2,000 for members.'],
  ] },
  { group: 'Running the city', rows: [
    ['Who hires and fires the city manager?', 'Council. It also decides how much power the manager gets.', 'Council.'],
    ['How many votes does it take to pass something?', 'More than half of the members there. At least four of the seven must show up.', 'More than half of the members there. At least four of the seven must show up.'],
    ['How many times does council vote on a new law?', 'Usually twice, at two meetings.', 'Once, now. Voters dropped the rule requiring two votes in November 2026.'],
  ] },
]
export const WEST_SOURCES = [s('Midland city charter', 'https://www.midlandtexas.gov/DocumentCenter/View/201/City-of-Midland-Charter'), s('Odessa city charter, Article V', 'https://ecode360.com/39848739'), s('Odessa charter propositions, Nov. 2026', 'https://www.odessa-tx.gov/DocumentCenter/View/22045'), s('Odessa council minutes, Nov. 17, 2026, official vote count (find the date in the list)', 'https://docspublished.io/cityofodessa')]

/** What each mayor can and can't do, from the same charters as the tables above. */
const DISASTER = 'Declare a local disaster. After seven days, council has to agree'
export const MAYOR: Record<City, { votes: string; veto: string; runs: string; can: string[]; cant: string[] }> = {
  'San Antonio': { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Run council meetings', 'Vote on every item', 'Call a special meeting', 'Sit on the boards of CPS Energy and SAWS, the city’s power and water utilities', DISASTER], cant: ['Veto what council passes', 'Pass anything without five more votes', 'Hire or fire the people who run departments', 'Give orders to city staff'] },
  Austin: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Run council meetings', 'Vote on every item', 'Call a special meeting', DISASTER], cant: ['Veto what council passes', 'Pass anything without five more votes', 'Hire or fire the people who run departments', 'Give orders to city staff'] },
  Houston: { votes: 'Yes', veto: 'No', runs: 'The mayor', can: ['Run the city day to day', 'Run council meetings', 'Vote on every item', 'Pick the people who run departments, if council approves', 'Fire them without asking council', 'Write the first draft of the budget', DISASTER], cant: ['Veto what council passes', 'Pass the budget without council', 'Keep an item off the agenda if three members ask for it in writing'] },
  Dallas: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Vote on every item, except on people the mayor picked for a job', 'Pick who sits on council’s committees and who leads them', 'Call a special meeting', DISASTER], cant: ['Veto what council passes', 'Pick the people who run departments', 'Keep an item off the agenda if five members sign a form'] },
  'Fort Worth': { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Vote on every item', 'Call a special meeting', DISASTER], cant: ['Veto what council passes', 'Pick the people who run departments', 'Keep an item off the agenda if a third of council signs a proposal'] },
  'El Paso': { votes: 'Only to break a tie', veto: 'Yes', runs: 'City manager', can: ['Run council meetings', 'Break a tie', 'Veto what council passes. It takes six of the eight members to undo a veto', 'Propose laws, and pick people for city boards if council agrees', 'Call a special meeting', DISASTER], cant: ['Vote when there is no tie', 'Veto a vote to fire the city manager or city attorney', 'Run the city day to day'] },
  'Corpus Christi': { votes: 'Yes', veto: 'Yes', runs: 'City manager', can: ['Run council meetings', 'Vote on every item', 'Veto what council passes. Five votes can undo a veto', DISASTER], cant: ['Pass a law without four more votes', 'Fire the city manager alone', 'Run city departments'] },
  Laredo: { votes: 'Yes', veto: 'Yes', runs: 'City manager', can: ['Run council meetings', 'Vote on every item', 'Veto what council passes. Five council members can undo a veto', 'Make motions and add items to the agenda', DISASTER], cant: ['Pass anything without four more votes', 'Veto a vote to fire the city manager', 'Run city departments'] },
  McAllen: { votes: 'Yes', veto: 'Yes', runs: 'City manager', can: ['Vote on every item', 'Veto what the commission passes. Five of the six commissioners can undo a veto', DISASTER], cant: ['Hire the city manager, city attorney or police and fire chiefs alone. The commission does that'] },
  Brownsville: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Vote on every item', 'Call a special meeting', DISASTER], cant: ['Veto what the commission passes', 'Hire the city manager or city attorney alone. The commission does that'] },
  Midland: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Vote on every item', DISASTER], cant: ['Veto what council passes', 'Hire or fire the city manager alone. Council does that'] },
  Lubbock: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Run council meetings', 'Vote on every item', 'Call a special meeting', DISASTER], cant: ['Veto what council passes', 'Hire or fire the city manager alone. Council does that'] },
  Odessa: { votes: 'Yes', veto: 'No', runs: 'City manager', can: ['Vote on every item', DISASTER], cant: ['Veto what council passes', 'Hire or fire the city manager alone. Council does that'] },
}

/** Where each city's list of mayor powers comes from. */
const STATE = MAYOR_SOURCES[0]
export const MAYOR_FROM: Record<City, Source[]> = {
  'San Antonio': [CODE, STAFF, ...MAYOR_SOURCES], Austin: [ATX2, ATX5, STATE], Houston: [...HOUSTON_SOURCES, STATE], Dallas: [...DALLAS_SOURCES, STATE], 'Fort Worth': [...FORT_WORTH_SOURCES, STATE], 'El Paso': [...EL_PASO_SOURCES, STATE], 'Corpus Christi': [...CORPUS_SOURCES, STATE], Laredo: [...LAREDO_SOURCES, STATE], McAllen: [...VALLEY_SOURCES.slice(0, 2), STATE], Brownsville: [...VALLEY_SOURCES.slice(2), STATE], Midland: [WEST_SOURCES[0], STATE], Odessa: [...WEST_SOURCES.slice(1), STATE], Lubbock: [...LUBBOCK_SOURCES, STATE],
}

export interface Rules { lede: string; groups: { group: string; rows: [question: string, answer: string][] }[]; sources: Source[]; checked: string[] }
const pick = (table: { group: string; rows: [string, string, string][] }[], i: 1 | 2) => table.map((g) => ({ group: g.group, rows: g.rows.map((r) => [r[0], r[i]] as [string, string]) }))
const READ = 'It was read on December 28, 2026.'
/** One city's rules, for its own page. The side-by-side tables use the same rows. */
export const RULES: Record<City, Rules> = {
  'San Antonio': { lede: 'Eleven people have one vote each: ten council members and the mayor. They hire a city manager to run the city.', groups: pick(DIFFER, 1), sources: [CODE, STAFF], checked: ['The San Antonio parts were checked against the current charter, Articles II to V, on December 27, 2026.', 'The timeline covers the big turning points, not every election. For the years under Spain, the 1772 and 1790 stories come from a local historian’s reading of the original letters.'] },
  Austin: { lede: 'Eleven people have one vote each: ten council members and the mayor. They hire a city manager to run the city.', groups: pick(DIFFER, 2), sources: DIFFER_SOURCES.filter((x) => x !== CODE && x !== STAFF), checked: ['What this page says about council and the city manager was checked against Articles II and V of the charter on December 27, 2026. The parts on recalls and the city auditor come from the city’s 2023 copy, with the changes voters approved in 2026.', 'A court stopped a charter vote planned for 2024, so nothing on that ballot took effect then.', 'The timeline covers the big turning points, not every election.'] },
  Houston: { lede: 'It has no city manager. The mayor runs the city, leads council meetings and votes, all at once. Council has 17 people, counting the mayor.', groups: HOUSTON, sources: HOUSTON_SOURCES, checked: ['This comes from Articles V, VI, VII and VII-a of the charter in the city’s online code, read on December 28, 2026.'] },
  Dallas: { lede: 'Fifteen votes, and a city manager council hired. The mayor has one vote and no veto, but picks who leads every council committee.', groups: DALLAS, sources: DALLAS_SOURCES, checked: [`This comes from the city’s charter in its online code, which was current through September 16, 2026, and from council’s own rules. ${READ}`] },
  'Fort Worth': { lede: 'Eleven votes, and a city manager council hired. Everyone is up for election every two years, and there is no limit on how long someone can serve.', groups: FORT_WORTH, sources: FORT_WORTH_SOURCES, checked: [`This comes from the city’s charter in its online code, which was current through September 29, 2026, and from council’s own rules. ${READ}`] },
  'El Paso': { lede: 'Eight members vote. The mayor runs the meetings, steps in only to break a tie, and can veto. A city manager runs the city.', groups: EL_PASO, sources: EL_PASO_SOURCES, checked: [`This comes from Articles II to V of the city’s charter in its online code, which was current through December 21, 2026. ${READ}`] },
  'Corpus Christi': { lede: 'Nine people vote: five members from districts, three elected by the whole city, and the mayor. A city manager runs the city.', groups: CORPUS, sources: CORPUS_SOURCES, checked: ['This comes from Articles I, II and III of the charter in the city’s online code, read on December 29, 2026. In November 2026, voters added a rule on water charges for large industrial users. The online copy was last updated before that.'] },
  Laredo: { lede: 'Nine people vote: eight members and the mayor. It takes five yes votes to pass anything. A city manager runs the city.', groups: LAREDO, sources: LAREDO_SOURCES, checked: [`This comes from the charter posted on the city’s website, as voters changed it in November 2024. ${READ}`] },
  McAllen: { lede: 'Here, council is called the city commission, and its members are commissioners. There are seven, counting the mayor. They hire a city manager to run the city.', groups: pick(VALLEY, 1), sources: VALLEY_SOURCES.slice(0, 2), checked: ['This comes from the city’s charter in its online code, read on December 28, 2026. The charter says little about the city manager, so that part comes from the city’s own website.'] },
  Brownsville: { lede: 'Here, council is called the city commission, and its members are commissioners. There are seven, counting the mayor. They hire a city manager to run the city.', groups: pick(VALLEY, 2), sources: VALLEY_SOURCES.slice(2), checked: ['This comes from the city’s charter in its online code, read on December 28, 2026. Voters approved 15 charter changes in November 2026. The ones listed here come from the city’s official vote count, which is still a draft, and the online charter may not show them yet.'] },
  Midland: { lede: 'Seven people are on council, with one vote each. The mayor is one of them. Council hires a city manager to run the city.', groups: pick(WEST, 1), sources: WEST_SOURCES.slice(0, 1), checked: ['This comes from the city’s posted charter, read on December 28, 2026. That copy is marked revised in 1996, so later changes could be missing.'] },
  Lubbock: { lede: 'Seven people are on council, with one vote each. The mayor is one of them. Council hires a city manager to run the city.', groups: LUBBOCK, sources: LUBBOCK_SOURCES, checked: ['This comes from Articles IV, IX and X of the charter in the city’s online code, read on January 1, 2027.'] },
  Odessa: { lede: 'Seven people are on council, with one vote each. The mayor is one of them. Council hires a city manager to run the city.', groups: pick(WEST, 2), sources: WEST_SOURCES.slice(1), checked: ['This comes from the city’s posted charter, read on December 28, 2026. The changes voters approved in November 2026 come from the city’s own ballot summary and official vote count.'] },
}
