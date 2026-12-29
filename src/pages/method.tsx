import Link from 'next/link'
import { Layout } from '../components/Layout'
import { byCity, data, EVIDENCE, evidenceOf, meetings, type Evidence } from '../lib/council'

const WORDS: [string, string][] = [
  ['Proposal', 'An idea on the table. Nothing has changed.'],
  ['Term sheet', 'A written outline of a possible deal. Usually, and in the arena’s case, not binding.'],
  ['Motion', 'A request for council to act. It has to pass to matter.'],
  ['Resolution', 'States a position or gives staff direction. Not a law.'],
  ['Ordinance', 'A local law or a formal approval, such as a budget.'],
  ['Authorized', 'Permission to spend or sign. The money has not moved yet.'],
  ['Signed agreement', 'A contract. Now someone can be held to it.'],
  ['Payment', 'Money has left the account.'],
  ['Abstain', 'Present, but choosing not to vote yes or no.'],
  ['Recuse', 'Stepping aside, usually because of a conflict of interest.'],
]

const DOORS = [
  { id: 'labels', name: 'What the labels mean' },
  { id: 'choose', name: 'How votes are chosen' },
  { id: 'numbers', name: 'How to read the numbers' },
  { id: 'words', name: 'Words worth knowing' },
  { id: 'rules', name: 'Rules this site follows' },
]

export default function Method() {
  const all = data.votes
  const count = (e: Evidence) => all.filter((v) => evidenceOf(v) === e).length
  const sa = byCity('San Antonio')
  return (
    <Layout title="How we know" path="/method" description="How votes are chosen, how each fact is checked and what the labels mean." doors={DOORS}>
      <h1>How we know</h1>
      <p className="intro">Every fact here should lead you to a record you can open. This page explains how votes are picked, how they are checked, and what is still missing.</p>

      <section aria-labelledby="labels">
        <h2 id="labels">What the labels mean</h2>
        <dl className="defs">{(Object.keys(EVIDENCE) as Evidence[]).map((e) => <div key={e}><dt><span className={`badge ${e}`}>{EVIDENCE[e].label}</span></dt><dd>{EVIDENCE[e].means} <strong>{count(e)} of {all.length} votes.</strong></dd></div>)}</dl>
        <p>When something could not be found, the page says “not on file.” That means it is missing here. It does not mean anyone did something wrong.</p>
      </section>

      <section aria-labelledby="choose">
        <h2 id="choose">How votes are chosen</h2>
        <p>The rule is the same in every city. Every vote with at least one yes and one no is listed, whatever the subject, if the record says who voted which way. That includes rezonings and contracts. Votes that drew only abstentions are left out, and so are votes where everyone voted no.</p>
        <p>Votes at one meeting on the same subject with the same yes and no votes are listed once. When a rezoning or ordinance came up more than once and the same people voted no, only the last vote is listed. Votes on how to run a meeting, such as ending debate or splitting up a question, are left out unless they decided whether an item moved ahead. Budget changes that council passed and then took back are left out too.</p>
        <p>San Antonio’s {sa.length} entries come from only {meetings(sa)} meetings, so they are not {sa.length} independent tests of anything.</p>
        <p>For San Antonio, all posted council minutes since Mayor Jones took office on June 18, 2025 were searched, zoning sessions included. About 80 of roughly 1,450 recorded votes had a no. The full minutes for October 1 and 29 and November 5 and 17, 2026 are not posted, so each ordinance and resolution the archive showed was read instead. Two numbers from November 5 could not be found.</p>
        <p>For Austin, all posted minutes from January 6, 2025 to November 19, 2026 were searched. About 180 of roughly 3,300 recorded votes had a no.</p>
        <p>For Houston, all posted council minutes from January 2, 2024 to December 9, 2026 were searched. About 100 of roughly 5,700 recorded votes had a no, and they appear here as {byCity('Houston').length} entries. Houston’s minutes often name only the members who voted no and say the rest voted yes. Here, that means everyone the minutes do not mark as away. When council changes the yearly budget or building plan, the minutes do not say who voted which way, so those votes are not listed. Narrow strips of land along highways are left off the Houston map.</p>
        <p>For Dallas, the list starts when the current council took office in June 2025. The city publishes how each member voted on every agenda item. That record was checked against the posted council minutes through November 4, 2026, and the no votes matched except where a vote’s page says otherwise. About 140 of roughly 1,850 recorded votes had a no, and they appear here as {byCity('Dallas').length} entries. Eight come only from the minutes, because the city’s record leaves them out. Most failed amendments are described with the vote they tried to change, not listed on their own. One vote is left out because the records disagree on whether anyone opposed it: renewing the Uptown improvement district on April 22, 2026. The minutes from November 10, 2026 on are not posted yet. The Lake Ray Hubbard part of District 9 is left off the Dallas map.</p>
        <p>For El Paso, the list starts when the current council took office in January 2025. All 108 posted sets of minutes were read, from regular, special and work session meetings through November 24, 2026. The no votes were checked against the city’s own online voting record and matched, except where a vote’s page says otherwise. There are {byCity('El Paso').length} entries. A few come only from the minutes, because the online record leaves them out. The mayor votes only to break a tie, so Mayor Johnson has no vote on most pages. Every tie Mayor Johnson broke has its own entry. Other failed amendments are described with the vote they tried to change. Left out are votes on breaks, speaking order and whether to take something up again, and two votes on the whole list of routine items, where the minutes do not say what the member objected to. The minutes from December 7, 2026 on are not posted yet.</p>
        <p>For Fort Worth, all posted council minutes from January 9, 2024 to November 17, 2026 were searched. About 40 of roughly 1,500 recorded votes had a no, and they appear here as {byCity('Fort Worth').length} entries. The minutes name whoever voted no, so everyone else who was there is counted as a yes. The city switched to a new records system in June 2026. For the four meetings from October 13 to November 17, 2026, the minutes were checked with the city’s own word search instead of being read page by page, and no votes against were found. A 10–1 vote from January 13, 2026 is left out because council took it back the same night. Minutes for December 2026 are not posted.</p>
        <p>For McAllen, all posted commission minutes from January 8, 2024 to November 9, 2026 were searched. About 35 of roughly 900 recorded votes had a no, and they appear here as {byCity('McAllen').length} entries. The minutes name only the members who voted no, and often count one vote fewer than the people there. In those cases, the vote of the person running the meeting is marked “not recorded.” A few counts leave out more people, and each is marked the same way. Otherwise, everyone there who is not named as voting no is counted as a yes. Minutes for January 26, September 24 and 28, November 2 and 23, and December 14, 2026 are not posted.</p>
        <p>For Brownsville, all posted commission minutes from January 2, 2024 to November 4, 2026 were searched, plus a draft for November 17. About 35 of roughly 1,000 recorded votes had a no, and they appear here as {byCity('Brownsville').length} entries. Minutes for November 19 and December 2026 are not posted.</p>
        <p>For Midland, all posted council minutes from January 14, 2025 to October 27, 2026 were searched. About 36 of roughly 700 recorded votes had a no, and they appear here as {byCity('Midland').length} entries. Minutes for November 17 and December 15, 2026 are not posted.</p>
        <p>For Odessa, all posted council minutes from November 26, 2024 to November 24, 2026 were searched. 19 of roughly 770 recorded votes had a no, and they appear here as {byCity('Odessa').length} entries. On June 23, 2026, a motion to pull a $3 million road item failed, but the minutes do not say who voted which way, so it is not listed. Minutes for December 8, 2026 are not posted.</p>
        <p>Known gaps: San Antonio’s and Austin’s December 2026 minutes are not posted. The only December votes here are three from San Antonio, taken from news coverage. The cities’ lists cover different months, so be careful comparing totals.</p>
        <p>Most council votes are unanimous. Looking only at the ones where they disagreed makes members seem more divided than they usually are.</p>
      </section>

      <section aria-labelledby="numbers">
        <h2 id="numbers">How to read the numbers</h2>
        <p><strong>Same vote.</strong> Two members match when both vote yes, both vote no or both abstain. Votes either one missed are left out. It shows what they did, not why.</p>
        <p><strong>Out of.</strong> 80% of 5 votes and 80% of 100 votes are not equally strong. That is why the count always sits beside the percentage.</p>
        <p><strong>Taking part.</strong> Counts only the votes on file. It is not an attendance rate.</p>
        <p><strong>Money.</strong> Proposed, authorized, signed and paid amounts are never added together.</p>
        <p>There are no scores, grades or political labels here.</p>
      </section>

      <section aria-labelledby="words">
        <h2 id="words">Words worth knowing</h2>
        <dl className="defs">{WORDS.map(([w, d]) => <div key={w}><dt>{w}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section aria-labelledby="rules">
        <h2 id="rules">Rules this site follows</h2>
        <p><strong>Same standard for everyone.</strong> Every member and every mayor is checked the same way.</p>
        <p><strong>Facts, not opinion.</strong> This site records what happened. It does not endorse anyone or tell you how to vote.</p>
        <p><strong>Headlines.</strong> Each decision has a short headline and a plain title. The plain title always appears with it, and headlines should not take a side. If one does, report it.</p>
        <p><strong>Backs up, clashes with, instead of.</strong> These labels compare what two decisions say and do. They are this site’s reading, not the city’s. They never describe a person or a motive. “Clashes with” is only used when council reversed itself on much the same question. “Instead of” is only used when council had two choices and passed one.</p>
        <p><strong>Paraphrase.</strong> Statements are shortened and reworded. Follow the source for the full record.</p>
        <p><strong>Right to respond.</strong> Anyone named here can ask for a correction or for added context. <Link href="/report">Report an error</Link>.</p>
        <p><strong>Privacy.</strong> No account, no ads and no saved quiz answers.</p>
        <p><strong>Access.</strong> Pages are built to work by keyboard, on a phone and with a screen reader. Tell us where they don’t.</p>
        <p><strong>Who runs it.</strong> Adrianna Addicks, a San Antonio resident.</p>
      </section>
    </Layout>
  )
}
