import type { City, Source } from './council'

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
export const DIFFER: [question: string, sa: string, austin: string][] = [
  ['Who draws the districts?', 'Council draws its own.', 'A commission of residents. Council can’t change its map.'],
  ['Who hires the city manager?', 'Council. It takes at least 67%, which is 8 of 11 votes.', 'Council, by majority. That is 6 of 11 votes.'],
  ['Who fires the city manager?', 'Council, by majority. The manager can ask for a public hearing first.', 'Council, by majority. After six months on the job, the manager can demand a hearing first.'],
  ['Can a council member become city manager?', 'Never, even after leaving council.', 'Not until two years after their term ends.'],
  ['Who picks the city attorney?', 'The city manager recommends someone, and council confirms. The city manager can fire the attorney.', 'Council. Voters took this job away from the city manager in November 2026.'],
  ['Who can call a special meeting?', 'The mayor, the city manager or any three council members.', 'The mayor or any two council members.'],
  ['Who can fire the city auditor?', 'Council, by majority, at any time.', 'Council, by majority, every five years. Sooner takes three-fourths of council.'],
  ['What if a seat opens up early?', 'With more than 120 days left, voters choose in a special election, and council can name someone to fill in. With less, council picks.', 'Voters choose in a special election, unless a regular one is within 90 days.'],
  ['How long can someone serve?', 'Two four-year terms, for good. Members first elected before 2025 are held to eight years. Time as mayor counts separately.', 'Two four-year terms in a row. A third takes signatures from 5% of the voters they represent. Time as mayor counts separately.'],
]

export interface Moment { year: string; head: string; text: string; sources: Source[] }

export const HISTORY: Record<City, Moment[]> = {
  'San Antonio': [
    { year: '1731', head: 'Texas’s first city government', text: 'Families from the Canary Islands settle San Fernando de Béxar, now San Antonio. On orders from Spain, the local captain appoints a council, called a cabildo. All of its first members are Canary Islanders. The council picks Juan Leal Goraz as alcalde, part mayor and part judge.', sources: [s('Texas State Historical Association', TSHA + 'handbook/entries/canary-islanders'), s('UTSA Institute of Texan Cultures', 'https://rrpress.utsa.edu/server/api/core/bitstreams/0de5f9de-9f2c-403f-bc83-51dd692ba1c7/content')] },
    { year: '1773', head: 'Council says no to the governor', text: 'Governor Ripperda orders council members to help rebuild the jail and barracks. They refuse, and he suspends them. Spain’s viceroy in Mexico puts them back. When a later governor makes a similar demand in 1785, he jails them, and that time the council loses.', sources: [COFFEE] },
    { year: '1790', head: 'A fight over self-dealing', text: 'Members had voted for their own successors, and three were set to keep their seats. Governor Pacheco throws out the result, fines them and orders a new election. They refuse, and two members travel to Mexico to appeal. No record of the ruling has turned up, but both are back on council the next year.', sources: [COFFEE] },
    { year: '1811', head: 'Revolt, then a junta', text: 'The town’s alcaldes, worried about losing their troops, back a retired captain, Juan Bautista de las Casas. He arrests the governor in January. In March, leading residents elect a 12-member junta, arrest Casas and return the town to Spain. The town is raised to the rank of city.', sources: [s('Texas State Historical Association, Casas Revolt', TSHA + 'handbook/entries/casas-revolt'), s('Juan Zambrano', TSHA + 'handbook/entries/zambrano-juan-jose-manuel-vicente'), s('San Fernando de Béxar', TSHA + 'handbook/entries/san-fernando-de-bexar')] },
    { year: '1820', head: 'Council seats go to a vote', text: 'San Antonio remakes its council to follow a new Spanish constitution. It ends lifetime seats and calls for elections. Only a small share of men can vote.', sources: [s('Texas State Historical Association, ayuntamientos', TSHA + 'handbook/entries/ayuntamiento'), s('Texas State University library', 'https://digital.library.txst.edu/server/api/core/bitstreams/e0be5c1a-f217-4eba-ab94-834401f2bc36/content')] },
    { year: '1827', head: 'Mexico’s rules', text: 'Under Mexico, the council is called an ayuntamiento. A new state constitution says the alcalde must change every year, along with half the council. Members must be able to read and write and must have lived in the area three years.', sources: [s('Constitution of Coahuila and Texas, 1827', 'https://tarlton.law.utexas.edu/constitutions/coahuila-texas-1827-eng/title-2-executive-power')] },
    { year: '1834', head: 'Juan Seguín leads', text: 'Juan Seguín serves as alcalde. He goes on to fight for Texas independence and returns as mayor in 1841.', sources: [ALCALDES, s('Texas State Library', 'https://www.tsl.texas.gov/treasures/giants/seguin/seguin-01')] },
    { year: '1837', head: 'A mayor and council', text: 'San Antonio becomes a city of the Republic of Texas, and John W. Smith is its first mayor. Most members of the first council are Mexican American. A mayor and council run the city for the next 77 years.', sources: [TEJANO, MYSA, ALCALDES, s('City financial report, 2023', 'https://sanantonio.gov/Portals/0/Files/Finance/FY2023-AnnualComprehensiveFinancialReport.pdf')] },
    { year: '1842', head: 'Mayor Seguín is forced out', text: 'Rivals accuse Mayor Seguín of siding with Mexico. He resigns in April and flees with his family. San Antonio does not have another Mexican American mayor for 139 years.', sources: [s('Texas State Library', 'https://www.tsl.texas.gov/treasures/giants/seguin/somervell-houston-1.html'), s('KSAT, 2021', 'https://ksat.com/news/local/2021/04/08/did-you-know-the-first-city-council-in-texas-was-created-in-san-antonio')] },
    { year: '1845', head: 'Mexican Americans lose their place', text: 'By 1845, Mexican Americans no longer hold most council seats. Of the 541 aldermen who serve from 1837 to 1904, 92 are Mexican American, and all but seven of those serve before 1867. That does not start to change much until the 1950s.', sources: [TEJANO] },
    { year: '1915', head: 'Commissioners take over', text: 'The city switches to a commission. It lasts until 1951.', sources: [MYSA] },
    { year: '1951', head: 'Voters hire a manager', text: 'Voters approve today’s charter by about 2 to 1. Nine council members, all elected citywide, pick the mayor from among themselves and hire a city manager.', sources: [MYSA] },
    { year: '1954', head: 'Recall and turnover', text: 'The mayor fires the second city manager in two years. Facing recall petitions, he and other members resign. Six replacements who were never elected take seats.', sources: [MYSA] },
    { year: '1955', head: 'One group wins control', text: 'The Good Government League, backed by business leaders, wins the council elections and holds a majority until 1975. Henry B. Gonzalez wins on his own, without its support.', sources: [MYSA] },
    { year: '1963', head: 'Lila Cockrell joins', text: 'The League asks Lila Cockrell to be its first woman candidate for council. She serves about a decade.', sources: [s('Texas Public Radio, 2019', 'https://www.tpr.org/news/2019-08-29/friends-and-family-say-goodbye-to-lila-cockrell-san-antonios-first-woman-mayor'), s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1975', head: 'Voters pick the mayor', text: 'Lila Cockrell becomes the first mayor chosen directly by voters under this charter, and the first woman to hold the job. The charter change took effect with that April’s election. The League loses its majority and closes a year later.', sources: [CODE, s('San Antonio Report, 2020', 'https://sanantonioreport.org/from-one-pioneer-to-another-henry-cisneros-tribute-to-lila-cockrell/'), MYSA] },
    { year: '1977', head: 'Ten districts', text: 'Under pressure from the U.S. Justice Department, voters replace citywide seats with 10 districts and a citywide mayor. That year’s election puts five Hispanic members and one Black member on council.', sources: [MYSA, s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1981', head: 'Mayor Cisneros', text: 'Henry Cisneros takes office as the first Mexican American mayor since Juan Seguín.', sources: [ALCALDES, s('KSAT, 2021', 'https://ksat.com/news/local/2021/04/08/did-you-know-the-first-city-council-in-texas-was-created-in-san-antonio')] },
    { year: '1991', head: 'Strict term limits', text: 'Voters limit members to two two-year terms in a lifetime.', sources: [MYSA] },
    { year: '2008', head: 'Limits loosen', text: 'Voters raise the limit to four two-year terms.', sources: [MYSA] },
    { year: '2018', head: 'Voters cap the manager', text: 'After a push by the firefighters’ union, voters limit the city manager’s pay and set an eight-year limit on the job.', sources: [s('San Antonio Report, 2024', 'https://sanantonioreport.org/san-antonio-city-charter-guide-2024-vote-election/')] },
    { year: '2024', head: 'The caps come off', text: 'Voters undo the 2018 limits, raise council pay, and change terms from two years to four.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments')] },
    { year: '2025', head: 'Elections move to November', text: 'Mayor Jones and the first council with four-year terms take office in June. In December, council votes 6–5 to move city elections from May to November, starting in 2029.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments'), s('This site’s vote page', '/decisions/sa-2025-12-18-elections')] },
  ],
  Austin: [
    { year: '1839', head: 'A mayor and eight aldermen', text: 'The Republic of Texas creates the city. Voters first elect a mayor and eight aldermen in January 1840. The number of aldermen later grows to as many as 20.', sources: [CLERK, s('City of Austin structure study', 'https://services.austintexas.gov/edims/document.cfm?id=224455')] },
    { year: '1868', head: 'Appointed, not elected', text: 'After the Civil War, the military names the aldermen from 1868 to 1870. The governor appoints them for 1871 and 1872.', sources: [CLERK] },
    { year: '1871', head: 'Austin’s first Black members', text: 'Henry Green Madison, appointed in 1871, is the first Black member. William G. Wilson, chosen in 1883, is the first one elected.', sources: [s('Austin Chronicle', 'https://www.austinchronicle.com/news/honoring-the-first-african-american-council-member-11770310/'), s('Austin Monitor, 2020', 'https://austinmonitor.com/stories/2020/06/former-council-member-berl-handcox-who-broke-the-color-barrier-dies-at-88/')] },
    { year: '1909', head: 'Wards disappear', text: 'A five-person commission replaces the aldermen, who had come from the city’s wards. Everyone is now elected citywide, and each member runs a city department.', sources: [LIBRARY, CLERK] },
    { year: '1924', head: 'Voters hire a manager', text: 'By a narrow vote, Austin chooses a council and city manager. It takes effect in 1926. The five members pick the mayor.', sources: [s('City of Austin resolution, 2014', 'https://services.austintexas.gov/edims/document.cfm?id=218839'), LIBRARY, CLERK] },
    { year: '1953', head: 'Seats get numbers', text: 'Candidates must now run for a numbered seat and win more than half the vote. Two years earlier, Arthur DeWitty, who led the local NAACP, had finished eighth in a race for five seats. Some writers say his run prompted the change. A federal appeals court let stand a finding that it was not meant to discriminate.', sources: [COURT, s('Texas Monthly', 'https://www.texasmonthly.com/news-politics/what-nobody-says-about-austin/')] },
    { year: '1971', head: 'Voters pick the mayor', text: 'Voters choose the mayor directly again, along with six council members. Berl Handcox becomes the first Black member since Austin hired a city manager.', sources: [CLERK, LIBRARY, s('Austin Chronicle', 'https://www.austinchronicle.com/news/honoring-the-first-african-american-council-member-11770310/')] },
    { year: '1975', head: 'The “gentlemen’s agreement”', text: 'John Treviño becomes the first Hispanic member. For decades, an unwritten deal is said to hold one seat for a Black member and one for a Hispanic member. People who were there disagree on who made it, and former Mayor Roy Butler said there was no deal. In 1989 a federal appeals court found no agreement that minority candidates could win only those two seats.', sources: [STATESMAN, s('KUT', 'https://www.kut.org/post/hispanic-leaders-call-change-gentlemens-agreement-just-not-yet'), COURT] },
    { year: '2012', head: 'Ten districts win', text: 'Voters approve 10 districts plus a citywide mayor, known as 10-1. A commission of residents, not council, draws the lines. Voters had turned down district plans several times before.', sources: [ATX2, CLERK, COURT] },
    { year: '2015', head: 'The first district council', text: 'Eleven members take office in January. Austin’s members answer to separate parts of the city for the first time since the wards ended in 1909.', sources: [CLERK, LIBRARY] },
    { year: '2021', head: 'No to a strong mayor', text: 'About 86% of voters reject a plan to drop the city manager and give the mayor that power, plus a veto. They also turn down an 11th district, and move mayor’s races to presidential election years.', sources: [CI21, s('KUT, May 2021', 'https://www.kut.org/politics/2021-05-01/may-2021-election-results-austins-eight-propositions')] },
    { year: '2026', head: 'Council gets the lawyer', text: 'Voters let council, not the city manager, pick the city attorney. They reject dropping the rule that council meet every week.', sources: [FOX] },
  ],
}

export const EVERYONE: Record<City, Source[]> = {
  'San Antonio': [ALCALDES, s('City of San Antonio, elected officials', 'https://www.sa.gov/Directory/Departments/OCC/Archives-Records/History/Elected-Officials')],
  Austin: [CLERK, s('Austin City Clerk, History of Mayors', 'https://www.austintexas.gov/clerk/programs/history-mayors')],
}
const CANVASS = s('Austin council transcript, official 2026 vote count', 'https://services.austintexas.gov/edims/document.cfm?id=485664')
export const DIFFER_SOURCES = [CODE, STAFF, ATX2, ATX5, ATX, AUG26, s('Austin charter election ordinance, Aug. 2026', 'https://services.austintexas.gov/edims/document.cfm?id=478849'), CANVASS]
export const SHELVED = s('Community Impact, Oct. 2026', 'https://communityimpact.com/east-austin/election/what-austin-voters-need-to-know-about-10-ballot-propositions-from-bonds-to-charter-changes/')
export const CHARTERS: Record<City, string> = { 'San Antonio': 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH', Austin: ATX2.url }

/** Timelines are grouped so nobody faces one long scroll. Each era starts at the year given. */
export const ERAS: Record<City, { from: string; name: string }[]> = {
  'San Antonio': [
    { from: '1731', name: 'Under Spain' },
    { from: '1827', name: 'Under Mexico' },
    { from: '1837', name: 'Mayors, aldermen, commissioners' },
    { from: '1951', name: 'Everyone elected citywide' },
    { from: '1977', name: 'Ten districts' },
  ],
  Austin: [
    { from: '1839', name: 'Mayors and aldermen' },
    { from: '1909', name: 'Everyone elected citywide' },
    { from: '2012', name: 'Ten districts' },
  ],
}
export const erasOf = (city: City) => {
  const all = HISTORY[city]
  const at = ERAS[city].map((e) => all.findIndex((m) => m.year === e.from))
  return ERAS[city].map((e, i) => ({ ...e, moments: all.slice(at[i], at[i + 1]) }))
}
