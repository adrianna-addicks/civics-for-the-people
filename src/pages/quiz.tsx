import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { called, data, fullName, result, type Vote } from '../lib/council'

const SITE = 'https://civics-for-the-people-xfny.vercel.app'
const ABOUT = 'Five real San Antonio council votes. Answer first, then see who voted like you.'

const QUESTIONS: [string, string][] = [
  ['sa-2026-08-17-ballot', 'Should San Antonio have asked voters to approve the city’s $489 million share of the Spurs arena?'],
  ['sa-2026-10-29-dc', 'Should every new data center need council approval?'],
  ['sa-2026-09-17-budget', 'Should council have adopted the 2027 budget, which raised the property tax rate?'],
  ['sa-2026-09-17-police', 'Should the budget have added 10 police officers by moving money from other programs?'],
  ['sa-2026-12-17-abolish', 'Should council have asked Congress to abolish Immigration and Customs Enforcement?'],
]
const questions = QUESTIONS.map(([id, text]) => ({ text, vote: data.votes.find((v) => v.id === id) as Vote }))
const members = data.officials.filter((o) => o.city === 'San Antonio')

export default function Quiz() {
  const [picks, setPicks] = useState<('yes' | 'no')[]>([])
  const [at, setAt] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  useEffect(() => { if (started.current) heading.current?.focus(); started.current = true }, [at])

  const done = at === questions.length
  const q = questions[Math.min(at, questions.length - 1)]
  const mine = picks[at]
  const names = (same: boolean) => members.filter((m) => (q.vote.votes[m.id] === mine) === same).map((m) => called(m.id)).join(', ') || 'No one'

  return (
    <>
      <Head>
        <title>How would you have voted? Civics for the People</title>
        <meta name="description" content={ABOUT} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta property="og:title" content="How would you have voted?" />
        <meta property="og:description" content={ABOUT} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE}/quiz`} />
        <meta property="og:image" content={`${SITE}/share-quiz.png`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <main className="quiz">
        <p className="site"><Link href="/">Civics for the People</Link></p>
        {!done ? (
          <>
            <p className="step">How would you have voted? Question {at + 1} of {questions.length}</p>
            <h1 ref={heading} tabIndex={-1}>{q.text}</h1>
            {!mine ? (
              <div className="answers">
                <button className="yes" onClick={() => setPicks([...picks, 'yes'])}>Yes</button>
                <button className="no" onClick={() => setPicks([...picks, 'no'])}>No</button>
              </div>
            ) : (
              <>
                <div className="answer" aria-live="polite">
                  <p>You said <strong>{mine}</strong>. Council: {result(q.vote).toLowerCase()}.</p>
                  <h2>Voted like you</h2><p>{names(true)}</p>
                  <h2>Voted the other way</h2><p>{names(false)}</p>
                  <p><Link href={`/#${q.vote.id}`}>Read about this vote</Link></p>
                </div>
                <div className="answers"><button className="next" onClick={() => setAt(at + 1)}>{at === questions.length - 1 ? 'See all five' : 'Next question'}</button></div>
              </>
            )}
          </>
        ) : (
          <>
            <h1 ref={heading} tabIndex={-1}>Your five votes beside theirs</h1>
            <p className="step">In district order. Five votes are not a full record.</p>
            <ul className="tally">
              {members.map((m) => <li key={m.id}><span>{fullName(m)}</span><span>same on {questions.filter((x, i) => x.vote.votes[m.id] === picks[i]).length} of {questions.length}</span></li>)}
            </ul>
            <p><Link href="/">See every vote</Link></p>
            <div className="answers"><button className="next" onClick={() => { setPicks([]); setAt(0) }}>Start over</button></div>
          </>
        )}
        <p className="note">Your answers are not saved or sent anywhere.</p>
      </main>
    </>
  )
}
