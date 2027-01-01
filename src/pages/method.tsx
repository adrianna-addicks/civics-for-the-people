import { CHECKED, STATS } from '../lib/stats'
import Link from 'next/link'
import { Layout } from '../components/Layout'
import { byCity, CITIES, data, EVIDENCE, evidenceOf, FOLLOW, followCount, formatDate, meetings, membersOf, SEARCHED, sharedVotes, slug, type Evidence, type FollowUp, ABSTAINED, RECUSED } from '../lib/council'

const WORDS: [string, string][] = [
  ['Proposal', 'An idea on the table. Nothing has changed.'],
  ['Term sheet', 'A written outline of a possible deal. Usually, and in the arena’s case, not binding.'],
  ['Motion', 'A request for council to act. It has to pass to matter.'],
  ['Resolution', 'States a position or gives staff direction. Not a law.'],
  ['Ordinance', 'A local law or a formal approval, such as a budget.'],
  ['Authorized', 'Permission to spend or sign. The money has not moved yet.'],
  ['Signed agreement', 'A contract. Now someone can be held to it.'],
  ['Payment', 'Money has left the account.'],
  ['Abstain', 'They were there but didn’t say yes or no. It’s not a no.'],
  ['Recuse', 'They stepped out of the vote, usually because of a conflict of interest. It’s not a no.'],
]

const DOORS = [
  { id: 'labels', name: 'What the labels mean' },
  { id: 'choose', name: 'How votes are chosen' },
  { id: 'city-numbers', name: 'Where the city numbers come from' },
  { id: 'followups', name: 'What happened after the vote' },
  { id: 'ballot', name: 'Council said, voters said' },
  { id: 'colleges', name: 'Colleges and universities' },
  { id: 'numbers', name: 'How to read the numbers' },
  { id: 'download', name: 'Download the data' },
  { id: 'words', name: 'Glossary' },
  { id: 'rules', name: 'Rules this site follows' },
]

export default function Method() {
  const all = data.votes
  const count = (e: Evidence) => all.filter((v) => evidenceOf(v) === e).length
  const [, a, b] = membersOf('Midland'), mid = byCity('Midland'), both = (p: string) => mid.filter((v) => v.votes[a.id] === p && v.votes[b.id] === p).length
  const ex = { city: 'Midland', a: a.id, b: b.id, yes: both('yes'), no: both('no'), both: both('abstain'), ...sharedVotes(a.id, b.id, mid) }
  const sa = byCity('San Antonio'), f = followCount(all)
  return (
    <Layout title="Sources and methods" path="/method" description="How votes are chosen, how each fact is checked and what the labels mean." doors={DOORS}>
      <h1>Sources and methods</h1>
      <p className="intro">Every fact here should lead you to a record you can open. This page explains how votes are picked, how they are checked, and what is still missing.</p>
      <p className="intro">This is a sample, not the whole picture. The goal is to keep going back for past votes and show them in maps and charts, so you have another way to get informed.</p>

      <section aria-labelledby="labels">
        <h2 id="labels">What the labels mean</h2>
        <dl className="defs">{(Object.keys(EVIDENCE) as Evidence[]).map((e) => <div key={e}><dt><span className={`badge ${e}`}>{EVIDENCE[e].label}</span></dt><dd>{EVIDENCE[e].means} <strong>{count(e)} of {all.length} votes.</strong></dd></div>)}</dl>
        <p>“Checked twice” means the roll call was read again after it was first entered. Both readings were done for this site, not by an outside reviewer.</p>
        <p>When something could not be found, the page says “not on file.” That means it is missing here. It does not mean anyone did something wrong.</p>
      </section>

      <section aria-labelledby="choose">
        <h2 id="choose">How votes are chosen</h2>
        <p>The rule is the same in every city. If at least one person said yes and at least one said no, the vote goes on the list, whatever the subject, as long as the record says who voted which way. Some may have been missed. That includes rezonings and contracts. Votes that drew only abstentions are left out, and so are votes where everyone voted no.</p>
        <p>Most council votes have no one against. This is how many recorded votes were searched, and how many had a no. Most of the counts are rounded.</p>
        <div className="follow-wrap"><table className="follow-table">
          <caption className="sr">Votes searched and votes with a no, by city</caption>
          <thead><tr><th scope="col">City</th><th scope="col">Recorded votes searched</th><th scope="col">Had a no</th><th scope="col">Share</th><th scope="col">Listed on this site</th></tr></thead>
          <tbody>{CITIES.map((c) => { const s = SEARCHED[c]; return <tr key={c}><th scope="row">{c}</th><td>{s ? s.of.toLocaleString('en-US') : 'Not counted'}</td><td>{s ? s.no : 'Not counted'}</td><td>{s ? `About ${Math.round((100 * s.no) / s.of)}%` : ''}</td><td>{byCity(c).length}</td></tr> })}</tbody>
        </table></div>
        <p>Fewer are listed than had a no because closely related votes are listed once. The cities cover different dates, so don’t use this table to rank them.</p>
        <p>Closely related votes at one meeting, such as several steps on one rezoning, are listed once when the same people voted yes and no. Separate decisions, such as a budget and a tax rate, get their own pages even when the votes match. That means one meeting can add several matching votes to a member’s count. When a rezoning or ordinance came up more than once and the same people voted no, only the last vote is listed. Votes on how to run a meeting, such as ending debate or splitting up a question, are left out unless they decided whether an item moved ahead. Budget changes that council passed and then took back are left out too.</p>
        <p>San Antonio’s {sa.length} entries come from only {meetings(sa)} meetings, so they are not {sa.length} independent tests of anything.</p>
        <p>For San Antonio, all posted council minutes since Mayor Jones took office on June 18, 2025 were searched, zoning sessions included. About 80 of roughly 1,450 recorded votes had a no. The full minutes for October 1 and 29 and November 5 and 17, 2026 are not posted, so each ordinance and resolution the archive showed was read instead. Two numbers from November 5 could not be found.</p>
        <p>For Austin, all posted minutes from January 6, 2025 to November 19, 2026 were searched. About 180 of roughly 3,300 recorded votes had a no. On December 29, 2026, the votes here were also compared with <a href="https://data.austintexas.gov/d/3c89-i35a">the city’s own voting list</a>, member by member. 90 of the {byCity('Austin').length} could be compared, and all 90 matched. The rest are mostly changes voted on along the way, which the city’s list leaves out, so they rest on the minutes alone.</p>
        <p>For Houston, all posted council minutes from January 2, 2024 to December 9, 2026 were searched. About 100 of roughly 5,700 recorded votes had a no, and they appear here as {byCity('Houston').length} entries. Houston’s minutes often name only the members who voted no and say the rest voted yes. Here, that means everyone the minutes do not mark as away. When council changes the yearly budget or building plan, the minutes do not say who voted which way, so those votes are not listed. Narrow strips of land along highways are left off the Houston map.</p>
        <p>For Dallas, the list starts when the current council took office in June 2025. The city publishes how each member voted on every agenda item. That record was checked against the posted council minutes through November 4, 2026, and the no votes matched except where a vote’s page says otherwise. About 140 of roughly 1,850 recorded votes had a no, and they appear here as {byCity('Dallas').length} entries. Eight come only from the minutes, because the city’s record leaves them out. Most failed amendments are described with the vote they tried to change, not listed on their own. One vote is left out because the records disagree on whether anyone opposed it: renewing the Uptown improvement district on April 22, 2026. The minutes from November 10, 2026 on are not posted yet. The Lake Ray Hubbard part of District 9 is left off the Dallas map.</p>
        <p>For El Paso, the list starts when the current council took office in January 2025. All 108 posted sets of minutes were read, from regular, special and work session meetings through November 24, 2026. The no votes were checked against the city’s own online voting record and matched, except where a vote’s page says otherwise. There are {byCity('El Paso').length} entries. A few come only from the minutes, because the online record leaves them out. The mayor votes only to break a tie, so Mayor Johnson has no vote on most pages. Every tie Mayor Johnson broke has its own entry. Other failed amendments are described with the vote they tried to change. Left out are votes on breaks, speaking order and whether to take something up again, and two votes on the whole list of routine items, where the minutes do not say what the member objected to. The minutes from December 7, 2026 on are not posted yet.</p>
        <p>For Corpus Christi, all posted minutes from January 14, 2025, when the current council took office, to December 1, 2026 were searched, including special meetings. About 200 of roughly 1,200 recorded votes had a no, and they appear here as {byCity('Corpus Christi').length} entries. Most ordinances there need two votes. When both had a no, they are listed once, under the final vote, with the first one in the note. Every roll call was checked against the count printed in the minutes. The December 15, 2026 meeting had no minutes yet, so only one vote from it is here, from news coverage, and others may be missing. Left out are votes on changes made along the way, unless the change is explained here, votes on how to run the mayor’s hearing, and one from November 10, 2026 that council took over again and passed with no one against it.</p>
        <p>For Laredo, the list starts in January 2025, when the current council first met. It comes from the city’s online voting record, which was read from January 28, 2025 to November 13, 2026. 55 of roughly 1,240 recorded votes had a no, and they appear here as {byCity('Laredo').length} entries. Each vote listed here was then checked against the minutes for that meeting. Many of those minutes are still marked preliminary. Two votes came out differently in the two records, and their pages say so. The record leaves some people blank or marks them “NP” without saying what that means, so they are shown as “not recorded.” Minutes for meetings with no votes against in the online record were not read, so some votes may be missing. The Laredo Morning Times reported a 5–3 vote in spring 2026 on alcohol at cigar lounges that is not in the city’s online record as a vote with a no. Left out are a vote to end a meeting and a vote to go into a private session.</p>
        <p>For Fort Worth, all posted council minutes from January 9, 2024 to November 17, 2026 were searched. About 40 of roughly 1,500 recorded votes had a no, and they appear here as {byCity('Fort Worth').length} entries. The minutes name whoever voted no, so everyone else who was there is counted as a yes. The city switched to a new records system in June 2026. For the four meetings from October 13 to November 17, 2026, the minutes were checked with the city’s own word search instead of being read page by page, and no votes against were found. A 10–1 vote from January 13, 2026 is left out because council took it back the same night. Minutes for December 2026 are not posted.</p>
        <p>For McAllen, all posted commission minutes from January 8, 2024 to November 9, 2026 were searched. About 35 of roughly 900 recorded votes had a no, and they appear here as {byCity('McAllen').length} entries. The minutes name only the members who voted no, and often count one vote fewer than the people there. In those cases, the vote of the person running the meeting is marked “not recorded.” A few counts leave out more people, and each is marked the same way. Otherwise, everyone there who is not named as voting no is counted as a yes. Minutes for January 26, September 24 and 28, November 2 and 23, and December 14, 2026 are not posted.</p>
        <p>For Brownsville, all posted commission minutes from January 2, 2024 to November 4, 2026 were searched, plus a draft for November 17. About 35 of roughly 1,000 recorded votes had a no, and they appear here as {byCity('Brownsville').length} entries. Minutes for November 19 and December 2026 are not posted.</p>
        <p>For Midland, all posted council minutes from January 14, 2025 to November 17, 2026 were searched. About 36 of roughly 700 recorded votes had a no, and they appear here as {byCity('Midland').length} entries. Nobody voted no at the November 16 and 17, 2026 meetings. Minutes for December 15 are not posted.</p>
        <p>For Odessa, all posted council minutes from November 26, 2024 to November 24, 2026 were searched. 19 of roughly 770 recorded votes had a no, and they appear here as {byCity('Odessa').length} entries. On June 23, 2026, a motion to pull a $3 million road item failed, but the minutes do not say who voted which way, so it is not listed. Minutes for December 8, 2026 are not posted.</p>
        <p>For Lubbock, all posted council minutes from January 14, 2025 to November 10, 2026 were searched. 86 of 428 recorded votes had a no, and with one vote from news coverage they appear here as {byCity('Lubbock').length} entries. The minutes name everyone who voted no. Most ordinances there need two votes. When both had a no, they are listed once, under the final vote, with the first one in the note. Changes voted on along the way are explained with the vote they belong to. Every roll call was checked against the count printed in the minutes. Minutes for December 2026 are not posted, so the December 10 vote on data centers comes from news coverage, and others may be missing.</p>
        <p>Known gaps: San Antonio’s and Austin’s December 2026 minutes are not posted. San Antonio’s three votes from December 17, 2026 come from news coverage. The cities’ lists cover different months, so be careful comparing totals.</p>
        <p>This is a sample, not the whole picture. It’s a count of who said yes, who said no and who sat it out. {ABSTAINED} {RECUSED} Those show up on each vote, but neither one counts as a yes or a no. Nobody expects a council to agree on everything. Most votes don’t get a single no, and those aren’t here, so don’t read this as how often they vote alike overall.</p>
      </section>

      <section aria-labelledby="city-numbers">
        <h2 id="city-numbers">Where the city numbers come from</h2>
        <p>The <Link href="/compare">City numbers</Link> pages have {STATS.length} numbers for each city, last checked {formatDate(CHECKED)}. Each one was read in a city, county, utility, state or federal record, or worked out from one, and links to it. When no record turned up, the page says “not found.” Odessa’s tax rate is the one exception: the city’s budget book lists it as proposed, so the final vote comes from news coverage.</p>
        <p>Rent, income, age, language and home ownership come from the Census Bureau’s 2025 survey, which is an estimate from a sample of homes. A few use an older survey, and the source next to the number says which. In smaller cities these surveys can be off by a few points, so don’t read much into a small gap. Population is the bureau’s July 2025 estimate.</p>
        <p>Household income adds up everyone in the home. Salary and pay are for one person. The full-time average is total full-time pay divided by the number of full-time workers, rounded to the nearest $100. Typical pay is the middle worker, and it includes people who work part time.</p>
        <p>Home values, salaries, poverty, college and the other numbers marked “on Census Reporter” are the Census Bureau’s, read on <a href="https://censusreporter.org/about/">Census Reporter</a>, a free site that republishes them. Unemployment comes from the Bureau of Labor Statistics. City debt comes from the Texas Bond Review Board and counts what gets paid back with taxes.</p>
        <p>“Per person” means the city’s total divided by the number of people. Budgets are what council approved, not what was spent. Austin’s police number and officer count come from its proposed budget. So do all of Lubbock’s budget numbers.</p>
        <p>Water and sewer are added up from each city’s posted rates for the same 5,000 gallons a month, so those can be compared. Electric and gas are estimates, marked “about.” They’re what people told the Census Bureau they paid in 2024. The Census gives price ranges, such as $50 to $74, so the site estimates the middle and rounds it to the nearest $5. Which cities let you pick your power company comes from ERCOT, the Public Utility Commission of Texas, AEP Texas and Oncor. The Census asks about water too, but many of its answers look like one month’s bill instead of a year’s, so the site doesn’t use them.</p>
        <p>Cities don’t all count things the same way. Cart sizes for trash are different, for example, and so are the years some numbers come from. When two cities didn’t count the same thing, the two-city page says so and gives no difference. None of this is a ranking.</p>
        <p>A link from a number to council votes means the votes are on the same subject. It doesn’t mean a vote caused the number.</p>
      </section>

      <section aria-labelledby="followups">
        <h2 id="followups">What happened after the vote</h2>
        <p>{f.passed} of the votes on this site passed. A follow-up was found for {f.found} of them. The rest are still listed, because the vote itself is on the record. Each vote that passed has one of these labels:</p>
        <dl className="defs">{(Object.keys(FOLLOW) as FollowUp[]).map((k) => <div key={k}><dt><span className={`follow ${k}`}>{FOLLOW[k].label}</span></dt><dd>{FOLLOW[k].means} <strong>{f[k]} of {f.passed} votes.</strong></dd></div>)}</dl>
        <p>The search was done in December 2026, with news coverage and city, state and court records. Bigger votes got more attention than small ones, such as a single rezoning or a yearly membership fee. Things may have changed since.</p>
        <div className="follow-wrap"><table className="follow-table">
          <caption className="sr">Follow-ups found, by city</caption>
          <thead><tr><th scope="col">City</th><th scope="col">Votes that passed</th><th scope="col">Follow-up found</th><th scope="col">Checked, nothing found</th><th scope="col">No follow-up yet</th></tr></thead>
          <tbody>{CITIES.map((c) => { const n = followCount(byCity(c)); return <tr key={c}><th scope="row">{c}</th><td>{n.passed}</td><td>{n.found}</td><td>{n.none}</td><td>{n.open}</td></tr> })}</tbody>
        </table></div>
        <p>The cities are not equally covered, so don’t use these numbers to compare how well councils follow through. McAllen’s search was the shortest. If you know what happened after a vote, <Link href="/report">send it in</Link>.</p>
      </section>

      <section aria-labelledby="ballot">
        <h2 id="ballot">Council said, voters said</h2>
        <p><Link href="/ballot">This page</Link> puts council’s vote next to the public vote on the same question. The public counts come from city and county election records. If a record is marked unofficial, or leaves out part of the city, the page says so.</p>
        <p>It’s the one place on this site that includes council votes where nobody said no, because the public still voted on those questions. Council’s vote was usually about putting a question on the ballot, so a yes doesn’t always mean a member was for the idea. Percentages are of the people who answered that question, not of everyone who voted that day. County-run questions, like the 2025 Bexar County arena vote, aren’t included.</p>
        <p>One Lubbock question isn’t here: a November 2024 vote on annexing the Highland Oaks neighborhood, because only people who lived there could vote on it.</p>
        <p>The page also shows how each voting precinct and council district voted. Those come from the counties’ own precinct counts, and they add up to the official totals. Under each map, “How these were counted” says how precincts were matched to districts and what’s left out. The precinct shapes are the Texas Legislative Council’s, simplified and trimmed to the city.</p>
        <p>Dallas and Odessa cross county lines, and no single count covers either one. This site added the counties’ counts together.</p>
        <p>One city record has a typo. Corpus Christi’s ordinance says 9,558 people voted against the crime control tax. The county’s precinct count attached to it says 19,558, which matches the percentage in the ordinance, so this site uses 19,558.</p>
      </section>

      <section aria-labelledby="colleges">
        <h2 id="colleges">Colleges and universities</h2>
        <p>The <Link href="/colleges">Colleges</Link> page covers all 13 cities. Who’s on each board, the tax, the tuition and the votes come from the colleges’ own pages and minutes. Odessa College’s minutes don’t say how anybody voted, so its votes come from a tax notice and the Odessa American. For Lubbock, it’s South Plains College, which has campuses there even though people in Lubbock don’t vote on its board or pay its tax. When a college’s website and its minutes say different things about a vote, this site uses the minutes.</p>
        <p>University prices, admissions and costs by family income come from the College Scorecard too. Only universities with at least 500 undergraduates get their own card. The names, jobs and terms of the regents who run the state universities come from each system’s own page, with a few from the governor’s office, the Texas State Directory and news reports. They were read on January 1, 2027.</p>
        <p>For the six boards that run state universities in these cities, this site read the regents’ posted minutes from August 2024 on (UNT’s start in November 2024) and picked the biggest votes, mostly about money, fees, new schools and campus rules. UT’s minutes don’t list regents’ votes by name. Texas A&M’s and Texas Southern’s do some of the time. One UH vote, from August 2026, comes from news reports because the minutes aren’t posted. UNT’s give a count for every vote but no names.</p>
        <p>A board’s big votes are listed even when nobody voted no. That’s different from the council pages, where a vote needs at least one no to be listed.</p>
        <p>Student counts, cost, graduation and pay come from the U.S. Department of Education’s College Scorecard. Every school it lists as open in each of those cities is there, with one exception. The Corpus Christi, Dallas, El Paso, Fort Worth, Laredo, Lubbock, Midland and Odessa lists come from the Scorecard’s search page, which leaves out some schools, like ones that only teach graduate students. Some nearby schools are added: Northeast Lakeview College in Universal City, UTRGV in Edinburg, UT Dallas in Richardson, UT Arlington, South Plains College in Levelland, and UT Permian Basin on Midland’s page.</p>
      </section>

      <section aria-labelledby="numbers">
        <h2 id="numbers">How to read the numbers</h2>
        <p><strong>Same vote.</strong> Two members match when both vote yes, both vote no or both abstain. Votes either one missed are left out. It shows what they did, not why.</p>
        <p><strong>An example you can check.</strong> {ex.a} and {ex.b} are both on {ex.city}’s council. They both voted yes, no or abstain on {ex.shared} of the {ex.city} votes here. They both said yes {ex.yes} times and both said no {ex.no} {ex.no === 1 ? 'time' : 'times'}{ex.both > 0 && `, and both abstained ${ex.both} ${ex.both === 1 ? 'time' : 'times'}`}. That is {ex.same} matches out of {ex.shared}, or {Math.round((100 * ex.same) / ex.shared)}%. <Link href={`/together#${slug(ex.a)}+${slug(ex.b)}`}>See this pair</Link></p>
        <p><strong>Out of.</strong> 80% of 5 votes and 80% of 100 votes are not equally strong. That is why the count always sits beside the percentage.</p>
        <p><strong>Taking part.</strong> Counts only the votes on file. It is not an attendance rate.</p>
        <p><strong>Money.</strong> Proposed, authorized, signed and paid amounts are never added together.</p>
        <p>There are no scores, grades or political labels here.</p>
      </section>

      <section aria-labelledby="download">
        <h2 id="download">Download the data</h2>
        <p>Every vote on this site, for all {CITIES.length} cities, as of {formatDate(data.asOf)}.</p>
        <ul className="plain">
          <li><a href="/data/votes.csv" download>Spreadsheet (CSV)</a>. One row for each person on each vote. Opens in Excel, Numbers or Google Sheets.</li>
          <li><a href="/data/votes.json" download>Full file (JSON)</a>. Everything, including sources and follow-ups. For programmers.</li>
        </ul>
        <p>Both files are a count of who said yes, who said no and who sat it out. If nobody said no, it’s not in there. Don’t use them to work out attendance, or how often members vote alike overall.</p>
      </section>

      <section aria-labelledby="words">
        <h2 id="words">Glossary</h2>
        <dl className="defs">{WORDS.map(([w, d]) => <div key={w}><dt>{w}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section aria-labelledby="rules">
        <h2 id="rules">Rules this site follows</h2>
        <p><strong>Same standard for everyone.</strong> Every member and every mayor is checked the same way.</p>
        <p><strong>Facts, not opinion.</strong> This site records what happened. It does not endorse anyone or tell you how to vote.</p>
        <p><strong>Titles.</strong> Each vote has a plain title that says what council was asked to do. Titles should not take a side. If one does, report it.</p>
        <p><strong>Five key votes.</strong> This site picks five for each council, because they involve big money, taxes or subjects that reach many residents. Everyone on that council gets the same five, unless they joined after most of them. It is a choice, not a ranking.</p>
        <p><strong>Reasons.</strong> Some pages have a reason from only one side, because that is all that was found. The page says when the other side’s reason is missing.</p>
        <p><strong>Follows, conflicts with, chosen over.</strong> These labels compare what two decisions say and do. They are this site’s reading, not the city’s. They never describe a person or a motive. “Conflicts with” is only used when council reversed itself on much the same question. “Chosen over” is only used when council had two choices and passed one.</p>
        <p><strong>Paraphrase.</strong> Statements are shortened and reworded. Follow the source for the full record.</p>
        <p><strong>Right to respond.</strong> Anyone named here can ask for a correction or for added context. <Link href="/report">Report an error</Link>.</p>
        <p><strong>Privacy.</strong> No account, no ads and no saved quiz answers.</p>
        <p><strong>Access.</strong> Pages are built to work by keyboard, on a phone and with a screen reader. Tell us where they don’t.</p>
        <p><strong>Who runs it.</strong> Adrianna Addicks, a San Antonio resident.</p>
      </section>
    </Layout>
  )
}
