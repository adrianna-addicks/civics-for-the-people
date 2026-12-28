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
        <p>San Antonio votes are listed when members disagreed on the arena, the budget, borrowing, council rules and elections, data centers, housing, the censure of the mayor or immigration, and a named roll call could be found. Austin votes are listed when members disagreed on the budget, borrowing, council rules, housing, development or 911 dispatch. Changes to the city charter count as council rules.</p>
        <p>In San Antonio and Austin, rezonings of a single property, land condemnations, and ordinary contracts and grants are left out. A vote needs at least one yes and one no, so votes with only an abstention are left out too.</p>
        <p>Midland and Odessa disagree so rarely that every vote with at least one no is listed, whatever the subject. That includes rezonings and contracts, so their lists are not picked the same way as the other two. When an ordinance came up twice and the same people voted no, only the last vote is listed.</p>
        <p>Votes at one meeting on the same subject with the same yes and no votes are listed once. Votes on how to run a meeting, such as ending debate, are not listed. San Antonio’s {sa.length} votes come from only {meetings(sa)} meetings, so they are not {sa.length} independent tests of anything.</p>
        <p>For San Antonio, the posted minutes of regular and special meetings since Mayor Jones took office on June 18, 2025 were searched for votes that fit these rules. For October 29 and November 5 and 17, 2026, the full minutes are not posted, so each ordinance and resolution the archive showed was read instead. Two numbers from November 5 could not be found. Work sessions, zoning sessions and committees were not searched.</p>
        <p>For Austin, the posted minutes of the 2026 regular, budget and special meetings were searched the same way. Only one 2025 meeting is covered.</p>
        <p>For Midland, all posted council minutes from January 14, 2025 to October 27, 2026 were searched. About 36 of roughly 700 recorded votes had a no, and they appear here as {byCity('Midland').length} entries. Minutes for November 17 and December 15, 2026 are not posted.</p>
        <p>For Odessa, all posted council minutes from November 26, 2024 to November 24, 2026 were searched. 19 of roughly 770 recorded votes had a no, and they appear here as {byCity('Odessa').length} entries. On June 23, 2026, a motion to pull a $3 million road item failed, but the minutes do not say who voted which way, so it is not listed. Minutes for December 8, 2026 are not posted.</p>
        <p>In Midland and Odessa, votes that drew only abstentions are left out. Most of those were members stepping aside from one item.</p>
        <p>Known gaps: San Antonio’s and Austin’s December 2026 minutes are not posted. The only December votes here are three from San Antonio, taken from news coverage. The cities’ lists cover different subjects and different months, so be careful comparing totals.</p>
        <p>Some San Antonio votes where members disagreed are on subjects this site does not list. They include water rates (June 18 and October 8, 2026), the police union contract (September 10, 2026), a Taser contract (October 15, 2026), a marketing contract (August 6, 2026), a Fiesta event agreement (April 9, 2026), a nomination to the appraisal board (October 2, 2025) and rules on abandoned animals (September 11, 2025).</p>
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
