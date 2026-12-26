import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { called, data, fullName, membersOf, result, type Vote } from '../lib/council'

type Pick = 'yes' | 'no' | 'unsure'
interface Question { id: string; ask: string; background: string; money: string; pro: string; con: string }

const QUESTIONS: Question[] = [
  { id: 'sa-2026-08-17-ballot', ask: 'Put the city’s share of the Spurs arena on the November ballot?', background: 'Council had approved a nonbinding outline for a $1.3 billion arena. County voters had already approved the county’s share. State law did not require a city vote.', money: 'Up to $489 million from the city.', pro: 'Residents should get the chance to say yes or no to the city’s money.', con: 'Residents had already debated and voted on the county’s part, and another vote could delay the project.' },
  { id: 'sa-2026-10-29-dc', ask: 'Require council approval for every new data center?', background: 'Council first turned down stricter rules from the mayor and looser rules from Whyte, each by one vote. This was the version left.', money: 'No cost figure is on file.', pro: 'Every proposed data center should come before council.', con: 'No statement against it is on file. The looser version would have allowed some data centers automatically in heavy industrial areas.' },
  { id: 'sa-2026-09-17-budget', ask: 'Adopt the 2027 budget, with a higher property tax rate?', background: 'The city faced a shortfall. This was the first increase in the property tax rate since 1992.', money: 'A $4.4 billion budget. About $49 more a year for the average homestead.', pro: 'Cuts would fall hardest on low-income residents, and losing services would cost everyone in the end.', con: 'The increase squeezed the middle class on top of higher fees, and moving some costs could have shrunk the shortfall.' },
  { id: 'sa-2026-09-17-police', ask: 'Add 10 police officers by moving money from other programs?', background: 'Two similar budget amendments failed with the same votes. They are counted once here.', money: 'The amount is not on file.', pro: 'More officers were a priority worth moving money for.', con: 'Adding officers this way was not strategic.' },
  { id: 'sa-2026-12-17-abolish', ask: 'Ask Congress to abolish Immigration and Customs Enforcement?', background: 'This was a resolution, which states a position. Council has no authority over the agency.', money: 'No city money was involved in the resolution as reported.', pro: 'No supporter’s reason is on file yet.', con: 'The agency should be reformed rather than abolished, and that work belongs to Congress.' },
]
const questions = QUESTIONS.map((q) => ({ ...q, vote: data.votes.find((v) => v.id === q.id) as Vote }))
const members = membersOf('San Antonio')
const SAY = { yes: 'yes', no: 'no', unsure: 'not sure' }

export default function Quiz() {
  const [picks, setPicks] = useState<Pick[]>([])
  const [at, setAt] = useState(0)
  const [shared, setShared] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  useEffect(() => { if (started.current) heading.current?.focus(); started.current = true }, [at])

  const done = at === questions.length
  const q = questions[Math.min(at, questions.length - 1)]
  const mine = picks[at]
  const names = (side: string) => members.filter((m) => q.vote.votes[m.id] === side).map((m) => called(m.id)).join(', ') || 'No one'
  const answered = questions.map((x, i) => ({ x, pick: picks[i] })).filter((a) => a.pick && a.pick !== 'unsure')
  const share = async () => {
    const text = 'Five real San Antonio council votes. What would you have done?'
    const url = `${window.location.origin}/quiz`
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); setShared(true) } } catch { /* closed without sharing */ }
  }

  return (
    <Layout title="If you had a seat at City Hall" path="/quiz" image="/share-quiz.png" className="quiz" description="Five real San Antonio council votes. Read both sides, cast your vote, then see what council did.">
      {!done ? (
        <>
          <p className="step">If you had a seat at City Hall. Vote {at + 1} of {questions.length}</p>
          <h1 ref={heading} tabIndex={-1}>{q.ask}</h1>
          {!mine ? (
            <>
              <p>{q.background}</p>
              <p><strong>The money.</strong> {q.money}</p>
              <div className="both"><div><h2>For</h2><p>{q.pro}</p></div><div><h2>Against</h2><p>{q.con}</p></div></div>
              <div className="answers three">
                <button className="yes" onClick={() => setPicks([...picks, 'yes'])}>Yes</button>
                <button className="no" onClick={() => setPicks([...picks, 'no'])}>No</button>
                <button className="unsure" onClick={() => setPicks([...picks, 'unsure'])}>Not sure</button>
              </div>
            </>
          ) : (
            <>
              <div className="answer" aria-live="polite">
                <p>You said <strong>{SAY[mine]}</strong>. Council: {result(q.vote).toLowerCase()}.</p>
                <p>{q.vote.outcome}</p>
                <h2>Voted yes</h2><p>{names('yes')}</p>
                <h2>Voted no</h2><p>{names('no')}</p>
                <p><Link href={`/decisions/${q.id}`}>Read the whole decision</Link></p>
                <Sources items={q.vote.sources} />
              </div>
              <div className="answers"><button className="next" onClick={() => setAt(at + 1)}>{at === questions.length - 1 ? 'See all five' : 'Next vote'}</button></div>
            </>
          )}
        </>
      ) : (
        <>
          <h1 ref={heading} tabIndex={-1}>Your votes beside theirs</h1>
          {answered.length > 0 ? (
            <>
              <p>You took a side on {answered.length} of {questions.length}. In district order:</p>
              <ul className="tally">
                {members.map((m) => <li key={m.id}><span>{fullName(m)}</span><span>same on {answered.filter((a) => a.x.vote.votes[m.id] === a.pick).length} of {answered.length}</span></li>)}
              </ul>
            </>
          ) : <p>You weren’t sure on any of them, so there is nothing to compare. That is a fair answer.</p>}
          <p><strong>What this can’t tell you.</strong> Five votes chosen because they split the council say very little about who represents you well. This is not a voting guide.</p>
          <p><Link href="/districts">Find your own district’s record</Link></p>
          <div className="answers">
            <button className="next" onClick={share}>{shared ? 'Link copied' : 'Send it to a neighbor'}</button>
            <button className="unsure" onClick={() => { setPicks([]); setAt(0); setShared(false) }}>Start over</button>
          </div>
        </>
      )}
      <p className="note">Your answers stay on this page. They are not saved or sent anywhere, and sharing does not include them.</p>
    </Layout>
  )
}
