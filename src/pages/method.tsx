import { Layout, ISSUES } from '../components/Layout'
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
const FIXES: [string, string][] = [
  ['Austin’s budget', 'The site said the average homeowner would pay about $400 more a year. The city’s figure is about $286. The $400 came from a news story that was later corrected.'],
  ['Austin’s earlier bonds', 'The site said about 90% of recent bond money was unspent. That was wrong. The city had not yet reached its benchmark of having 90% spent.'],
  ['Austin’s tax rate', 'The site called it a 3.5% increase. The minutes call it effectively 8.3%. The 3.5% is a state limit.'],
  ['Austin’s eviction prevention vote', 'It passed 11–0, not 9–0, and it set a priority for housing money rather than moving any.'],
  ['Veterans’ housing vouchers', 'The rule covers landlords with more than five units. The site said five or more properties.'],
  ['Arena land', 'The page left out that the $60 million is borrowed, that it could cost more than $115 million with financing, and that three cultural projects were in the same vote.'],
  ['Policy requests', 'The page said a request’s status cannot change without a council vote. The rule is that a new mayor or council does not reset it.'],
  ['Quiz', 'Two San Antonio questions said no reason was on file for one side. There was one for each, and both were added. Abstentions no longer count as a mismatch with your answer.'],
  ['Missing San Antonio votes', 'The site listed 24 San Antonio votes. A search of the minutes found 23 more that fit, and they were added. “Council rules” now also covers elections, and the budget now also covers borrowing, as it does for Austin.'],
  ['Missing Austin votes', 'The site listed 18 Austin votes. A search of the 2026 minutes found 21 more that fit its own rules, and they were added. That changed how often each member was outvoted and who matches most.'],
  ['The mayors', 'The home page said both mayors get outvoted more often than not. Some Austin votes are not listed yet, so it now shows the counts without that claim.'],
  ['Clashes with', 'Four pairs were marked as clashes when they were not. Turning down 10 extra police officers does not clash with a budget that already had 49 planned. The others were Austin’s building heights, the Midtown tax zone, and changing the June bond committee plan before voting it down. All four were removed.'],
  ['Backs up', 'Two pairs were removed. Setting local police policy does not back up asking Congress to abolish ICE, and Mayor Jones voted yes on one and no on the other. The two votes on veterans’ housing vouchers were repeat tries at the same idea.'],
  ['Cancels out', 'This label said passing one idea ended the other. In some cases the other had already been voted down. It is now “Instead of.”'],
  ['Votes that came down to one', 'The count left out votes that passed with exactly six yes votes, and the December housing voucher vote, which needed one more yes. They are now included.'],
  ['San Antonio next to Austin', 'Sending arena money and a parks bond to voters was labeled “Opposite answers.” They are different kinds of money, so the label was removed.'],
  ['Austin homes', 'Two titles said council allowed two, three and four homes on a lot. Council only started writing those rules.'],
  ['Arena land amendment', 'Mayor Jones’s reason for her no vote was missing, and the housing part was not credited to Kaur. Both were added from the September 10, 2026 minutes.'],
  ['Arena term sheet', 'Mungia’s reason was too short to explain his vote. It now includes his point that the city could still back out.'],
  ['District 2, August 2025', 'McKee-Rodriguez looked absent. A temporary member, Leo Castillo-Anguiano, held the seat that day.'],
  ['Who votes together', 'Closest matches were ranked by percentage, which favored members who missed votes. They are now ranked by number of matching votes, with percentages and counts shown on each member’s page.'],
  ['Austin 911', 'The page said council moved 911 call takers out of the police department. Council created an office and started the transition; the call takers had not moved.'],
  ['Fuentes', 'An early version showed missed votes without saying she was on parental leave.'],
  ['Mungia and Spears', 'An early version described their votes as changes of position. The record did not support that, and it was removed.'],
]

export default function Method() {
  const all = data.votes
  const count = (e: Evidence) => all.filter((v) => evidenceOf(v) === e).length
  const sa = byCity('San Antonio')
  return (
    <Layout title="How we know" path="/method" description="How votes are chosen, how each fact is checked, what the labels mean, and what has been corrected.">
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
        <p>In both cities, rezonings of a single property, land condemnations, and ordinary contracts and grants are left out. A vote needs at least one yes and one no, so votes with only an abstention are left out too.</p>
        <p>Votes at one meeting on the same subject with the same yes and no votes are listed once. Votes on how to run a meeting, such as ending debate, are not listed. San Antonio’s {sa.length} votes come from only {meetings(sa)} meetings, so they are not {sa.length} independent tests of anything.</p>
        <p>For San Antonio, the posted minutes of regular and special meetings since Mayor Jones took office on June 18, 2025 were searched for votes that fit these rules. For October 29 and November 5 and 17, 2026, the full minutes are not posted, so each ordinance and resolution the archive showed was read instead. Two numbers from November 5 could not be found. Work sessions, zoning sessions and committees were not searched.</p>
        <p>For Austin, the posted minutes of the 2026 regular, budget and special meetings were searched the same way. Only one 2025 meeting is covered.</p>
        <p>Known gaps: neither city’s December 2026 minutes are posted. The only December votes here are three from San Antonio, taken from news coverage. The two cities’ lists cover different subjects and different months, so be careful comparing totals.</p>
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
        <p><strong>Same standard for everyone.</strong> Every member and both mayors are checked the same way.</p>
        <p><strong>Facts, not opinion.</strong> This site records what happened. It does not endorse anyone or tell you how to vote.</p>
        <p><strong>Headlines.</strong> Each decision has a short headline and a plain title. The plain title always appears with it, and headlines should not take a side. If one does, report it.</p>
        <p><strong>Backs up, clashes with, instead of.</strong> These labels compare what two decisions say and do. They are this site’s reading, not the city’s. They never describe a person or a motive. “Clashes with” is only used when council reversed itself on much the same question. “Instead of” is only used when council had two choices and passed one.</p>
        <p><strong>Paraphrase.</strong> Statements are shortened and reworded. Follow the source for the full record.</p>
        <p><strong>Right to respond.</strong> Anyone named here can ask for a correction or for added context. Use the link below.</p>
        <p><strong>Privacy.</strong> No account, no ads and no saved quiz answers.</p>
        <p><strong>Access.</strong> Pages are built to work by keyboard, on a phone and with a screen reader. Tell us where they don’t.</p>
        <p><strong>Who runs it.</strong> Adrianna Addicks, a San Antonio resident.</p>
      </section>

      <section aria-labelledby="corrections">
        <h2 id="corrections">Corrections</h2>
        <p>All of these were made on December 25 and 26, 2026.</p>
        <dl className="defs">{FIXES.map(([w, d]) => <div key={w}><dt>{w}</dt><dd>{d}</dd></div>)}</dl>
        <p><a href={ISSUES} target="_blank" rel="noreferrer">Report an error</a></p>
        <p><a href="https://github.com/adrianna-addicks/civics-for-the-people/commits/main" target="_blank" rel="noreferrer">See every change ever made to this site</a></p>
      </section>
    </Layout>
  )
}
