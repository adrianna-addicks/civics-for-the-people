import type { City, Source } from './council'

const s = (label: string, url: string): Source => ({ label, url })
export const GUIDE = s('San Antonio charter text, 2024 city voter guide', 'https://www.sa.gov/files/assets/main/v/1/occ/documents/voter-information-guide.pdf')
export const CODE = s('San Antonio charter, online code', 'https://library.municode.com/tx/san_antonio/codes/code_of_ordinances?nodeId=PTICH_ARTIICICO_S10CICL')
export const ATX = s('Austin charter text, 2023 city copy', 'https://services.austintexas.gov/edims/document.cfm?id=426975')
const FOX = s('Fox 7 Austin, Nov. 2026', 'https://www.fox7austin.com/news/2026-election-which-city-austin-propositions-passed-failed')
const CLERK = s('Austin City Clerk, History of Council', 'https://www.austintexas.gov/clerk/programs/history-council')
const DISTRICTS = s('NAACP and Hispanic Coalition history, filed with the City of Austin', 'https://services.austintexas.gov/edims/document.cfm?id=367111')
const MYSA = s('MySA, 2015', 'https://www.mysanantonio.com/opinion/commentary/article/Bumpy-road-to-city-s-current-form-of-government-6223668.php')
const CI21 = s('Community Impact, May 2021', 'https://communityimpact.com/austin/central-austin/city-county/2021/05/01/austin-may-1-election-see-the-results-from-all-eight-propositions/')

/** Where the two charters part ways. */
export const DIFFER: [question: string, sa: string, austin: string][] = [
  ['Who hires the city manager?', 'Council. It takes at least 67%, which is 8 of 11 votes.', 'Council, by majority. That is 6 of 11 votes.'],
  ['Who fires the city manager?', 'Council, by majority.', 'Council, by majority. After six months on the job, the manager can demand a hearing.'],
  ['Who picks the city attorney?', 'The city manager recommends someone. Council confirms.', 'Council. Voters took this job away from the city manager in November 2026.'],
  ['Who can call a special meeting?', 'The mayor, the city manager or any three council members.', 'The mayor or any two council members.'],
  ['How big is a recall petition?', 'Signatures from 10% of voters.', 'Signatures from 10% of voters in the area that member represents.'],
  ['How long can someone serve?', 'Two four-year terms. Members first elected before 2025 are held to eight years in all.', 'Two four-year terms in a row. A third takes signatures from 5% of voters.'],
]

export interface Moment { year: string; head: string; text: string; sources: Source[] }

export const HISTORY: Record<City, Moment[]> = {
  'San Antonio': [
    { year: '1837', head: 'A mayor and council', text: 'San Antonio becomes a city of the Republic of Texas. A mayor and council run it for the next 77 years.', sources: [MYSA, s('City financial report, 2023', 'https://sanantonio.gov/Portals/0/Files/Finance/FY2023-AnnualComprehensiveFinancialReport.pdf')] },
    { year: '1915', head: 'Commissioners take over', text: 'The city switches to a commission. It lasts until 1951.', sources: [MYSA] },
    { year: '1951', head: 'Voters hire a manager', text: 'Voters approve today’s charter by about 2 to 1. Nine council members, all elected citywide, pick the mayor from among themselves and hire a city manager.', sources: [MYSA] },
    { year: '1954', head: 'Recall and turnover', text: 'The mayor fires the second city manager in two years. Facing recall petitions, he and other members resign. Six replacements who were never elected take seats.', sources: [MYSA] },
    { year: '1955', head: 'One group wins control', text: 'The Good Government League, backed by business leaders, wins the council elections and holds a majority until 1975. Henry B. Gonzalez wins on his own, without its support.', sources: [MYSA] },
    { year: '1963', head: 'Lila Cockrell joins', text: 'The League asks Lila Cockrell to be its first woman candidate for council. She serves about a decade.', sources: [s('Texas Public Radio, 2019', 'https://www.tpr.org/news/2019-08-29/friends-and-family-say-goodbye-to-lila-cockrell-san-antonios-first-woman-mayor'), s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1975', head: 'Voters pick the mayor', text: 'Lila Cockrell becomes the first mayor chosen directly by voters under this charter, and the first woman to hold the job. The League loses its majority and closes a year later.', sources: [s('San Antonio Report, 2020', 'https://sanantonioreport.org/from-one-pioneer-to-another-henry-cisneros-tribute-to-lila-cockrell/'), MYSA] },
    { year: '1977', head: 'Ten districts', text: 'Under pressure from the U.S. Justice Department, voters replace citywide seats with 10 districts and a citywide mayor. That year’s election puts five Hispanic members and one Black member on council.', sources: [MYSA, s('San Antonio Report, 2019', 'https://sanantonioreport.org/san-antonio-political-pioneer-lila-cockrell-dies-at-97/')] },
    { year: '1991', head: 'Strict term limits', text: 'Voters limit members to two two-year terms in a lifetime.', sources: [MYSA] },
    { year: '2008', head: 'Limits loosen', text: 'Voters raise the limit to four two-year terms.', sources: [MYSA] },
    { year: '2018', head: 'Voters cap the manager', text: 'After a push by the firefighters’ union, voters limit the city manager’s pay and set an eight-year limit on the job.', sources: [s('San Antonio Report, 2024', 'https://sanantonioreport.org/san-antonio-city-charter-guide-2024-vote-election/')] },
    { year: '2024', head: 'The caps come off', text: 'Voters undo the 2018 limits, raise council pay, and change terms from two years to four.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments')] },
    { year: '2025', head: 'Elections move to November', text: 'Mayor Jones and the first council with four-year terms take office in June. In December, council votes 6–5 to move city elections from May to November, starting in 2029.', sources: [s('Texas Public Radio, Nov. 2024', 'https://www.tpr.org/government-politics/2024-11-06/san-antonio-voters-approve-all-six-charter-amendments'), s('This site’s vote page', '/decisions/sa-2025-12-18-elections')] },
  ],
  Austin: [
    { year: '1839', head: 'A mayor and eight aldermen', text: 'The Republic of Texas creates the city. Voters first elect a mayor and eight aldermen in January 1840. The number of aldermen later grows to as many as 20.', sources: [CLERK, s('City of Austin structure study', 'https://services.austintexas.gov/edims/document.cfm?id=224455')] },
    { year: '1868', head: 'Appointed, not elected', text: 'After the Civil War, the military names the aldermen from 1868 to 1870. The governor appoints them for 1871 and 1872.', sources: [CLERK] },
    { year: '1880s', head: 'Two Black members', text: 'Voters elect two Black council members. The next one is elected in 1971.', sources: [DISTRICTS] },
    { year: '1909', head: 'Wards disappear', text: 'A five-person commission replaces the aldermen. Everyone is now elected citywide, and each member runs a city department.', sources: [CLERK, DISTRICTS] },
    { year: '1924', head: 'A manager, by 35 votes', text: 'Voters narrowly choose a council and city manager. It takes effect in 1926. The five members pick the mayor.', sources: [DISTRICTS] },
    { year: '1953', head: 'Seats get numbers', text: 'Candidates must run for a numbered seat and win more than half the vote. The NAACP and Hispanic Coalition say this kept Black voters from uniting behind one candidate.', sources: [DISTRICTS, CLERK] },
    { year: '1971', head: 'Voters pick the mayor', text: 'Austin elects its mayor directly for the first time, along with six council members. Berl Handcox becomes the first Black member in more than 80 years.', sources: [CLERK, DISTRICTS] },
    { year: '1975', head: 'The “gentlemen’s agreement”', text: 'John Treviño becomes the first Hispanic member. By the NAACP and Hispanic Coalition’s account, white business leaders agree not to back anyone running against a Black candidate for one seat or a Hispanic candidate for another.', sources: [DISTRICTS] },
    { year: '2012', head: 'Ten districts win', text: 'Voters approve 10 districts plus a citywide mayor, known as 10-1. A citizen commission, not council, draws the lines.', sources: [DISTRICTS, CLERK] },
    { year: '2015', head: 'The first district council', text: 'Eleven members take office in January. It is the first time in more than 100 years that Austin’s members answer to separate parts of the city.', sources: [CLERK, DISTRICTS] },
    { year: '2021', head: 'No to a strong mayor', text: 'About 86% of voters reject a plan to drop the city manager and give the mayor that power, plus a veto. They also turn down an 11th district, and move mayor’s races to presidential election years.', sources: [CI21, s('KUT, May 2021', 'https://www.kut.org/politics/2021-05-01/may-2021-election-results-austins-eight-propositions')] },
    { year: '2026', head: 'Council gets the lawyer', text: 'Voters let council, not the city manager, pick the city attorney. They reject dropping the rule that council meet every week.', sources: [FOX] },
  ],
}

export const EVERYONE: Record<City, Source[]> = {
  'San Antonio': [s('City of San Antonio, elected officials', 'https://www.sa.gov/Directory/Departments/OCC/Archives-Records/History/Elected-Officials')],
  Austin: [CLERK, s('Austin City Clerk, History of Mayors', 'https://www.austintexas.gov/clerk/programs/history-mayors')],
}
export const DIFFER_SOURCES = [GUIDE, ATX, FOX]
