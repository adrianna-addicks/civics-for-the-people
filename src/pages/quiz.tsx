import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { called, CITIES, cityClass, data, fullName, membersOf, result, slug, type City, type Vote } from '../lib/council'
import { usePlace } from '../lib/place'

type Pick = 'yes' | 'no' | 'unsure'
interface Question { id: string; ask: string; background: string; money: string; pro: string; con: string }

const QUESTIONS: Record<City, Question[]> = {
 'San Antonio': [
  { id: 'sa-2026-08-17-ballot', ask: 'Put the city’s share of the Spurs arena on the November ballot?', background: 'Council had approved a nonbinding outline for a $1.3 billion arena. County voters had already approved the county’s share. State law did not require a city vote.', money: 'Up to $489 million from the city.', pro: 'Residents should get the chance to say yes or no to the city’s money.', con: 'Residents had already debated and voted on the county’s part, and another vote could delay the project.' },
  { id: 'sa-2026-10-29-dc', ask: 'Require council approval for every new data center?', background: 'Council also considered a stricter version from Mayor Jones and a looser one from the Zoning Commission. Each failed by one vote.', money: 'No cost figure is on file.', pro: 'Every proposed data center should come before council.', con: 'It goes too far, sets no clear standard, and leaves businesses unsure whether they are welcome.' },
  { id: 'sa-2026-09-17-budget', ask: 'Adopt the 2027 budget, with a higher property tax rate?', background: 'The city faced a shortfall. This was the first increase in the property tax rate since 1992.', money: 'A $4.4 billion budget. About $49 more a year for the average homestead, by KSAT’s count.', pro: 'Cuts would fall hardest on low-income residents, and losing services would cost everyone in the end.', con: 'The increase squeezed the middle class on top of higher fees, and moving some costs could have shrunk the shortfall.' },
  { id: 'sa-2026-09-17-police', ask: 'Add 10 police officers by cutting other programs and raising some fees?', background: 'Two similar budget amendments failed with the same votes. They are counted once here.', money: 'One version cost $1.6 million. The other cost about $1.16 million.', pro: 'More officers were a priority worth moving money for.', con: 'Adding officers this way was not strategic.' },
  { id: 'sa-2026-12-17-abolish', ask: 'Ask Congress to abolish Immigration and Customs Enforcement?', background: 'This was a resolution, which states a position. Council has no authority over the agency.', money: 'No city money was involved in the resolution as reported.', pro: 'It tells the federal government what this council wants, and it is one step in a longer effort.', con: 'The agency should be reformed rather than abolished, and that work belongs to Congress.' },
 ],
 Austin: [
  { id: 'au-2026-08-04-bond', ask: 'Get a parks and libraries bond ready for the November ballot?', background: 'City financial staff had suggested waiting until 2028, because the city had not yet spent 90% of the money from earlier bonds. Voters would have the final say.', money: 'Two measures totaling $295 million. A bond is borrowed money, repaid through property taxes.', pro: 'Parks need the money, and East Austin is especially short of libraries.', con: 'Residents are already carrying enough cost, and waiting would protect the public’s trust.' },
  { id: 'au-2026-08-12-911', ask: 'Create an office to take 911 calls out of the police department?', background: 'The police, fire and emergency medical chiefs objected. A consultant’s early findings in July favored keeping 911 with the police. The full report was not finished yet.', money: 'About $1.4 million to start the office.', pro: 'Emergency communications need to change, and this is a first step.', con: 'Council should see the full report first. The current system could be improved instead.' },
  { id: 'au-2026-07-23-dogshead', ask: 'Create a special tax zone for the Dog’s Head development?', background: 'Dog’s Head is about 2,600 acres in Southeast Austin. In a tax zone, growth in tax revenue pays for projects inside its borders.', money: 'Future growth in taxes from the area. No fixed total is on file here.', pro: 'It could transform the city.', con: 'Growth is welcome, but the city bargained from a weak position.' },
  { id: 'au-2026-08-12-reserves', ask: 'Use reserve money to avoid cutting library contracts?', background: 'Reserves are the city’s savings. Another member had proposed the cut to library contracts.', money: '$326,321.', pro: 'No supporter’s reason is on file. The library contracts would keep their funding.', con: 'It spends one-time money on a cost that comes back every year.' },
  { id: 'au-2026-08-12-budget', ask: 'Adopt the 2026-27 budget?', background: 'Council voted on the whole budget after changing parts of it the same day. The property tax rate was a separate vote.', money: 'A $6.6 billion budget. About $286 more a year in taxes and fees for the typical homeowner.', pro: 'It was imperfect, but it protected services residents rely on.', con: 'Voters are squeezed, and the budget did not accomplish its goals.' },
 ],
}
const SAY = { yes: 'yes', no: 'no', unsure: 'not sure' }

export default function Quiz() {
  const [city, setCity] = useState<City>('San Antonio')
  const questions = QUESTIONS[city].map((q) => ({ ...q, vote: data.votes.find((v) => v.id === q.id) as Vote }))
  const members = membersOf(city)
  const [picks, setPicks] = useState<Pick[]>([])
  const [at, setAt] = useState(0)
  const [shared, setShared] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  useEffect(() => { if (started.current) heading.current?.focus(); started.current = true }, [at])

  const { city: home } = usePlace()
  useEffect(() => { if (window.location.hash === '#austin') setCity('Austin'); else if (home && at === 0 && !picks.length) setCity(home) }, [home]) // eslint-disable-line react-hooks/exhaustive-deps
  const start = (c: City) => { setCity(c); setPicks([]); setAt(0); setShared(false); window.history.replaceState(null, '', `#${slug(c)}`) }
  const other = CITIES.find((c) => c !== city)!

  const done = at === questions.length
  const q = questions[Math.min(at, questions.length - 1)]
  const mine = picks[at]
  const names = (side: string) => members.filter((m) => q.vote.votes[m.id] === side).map((m) => called(m.id)).join(', ') || 'No one'
  const answered = questions.map((x, i) => ({ x, pick: picks[i] })).filter((a) => a.pick && a.pick !== 'unsure')
  const share = async () => {
    const text = `Five real ${city} council votes. What would you have done?`
    const url = `${window.location.origin}/quiz#${slug(city)}`
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); setShared(true) } } catch { /* closed without sharing */ }
  }

  return (
    <Layout title="If you had a seat at City Hall" path="/quiz" image="/share-quiz.png" className="quiz" description="Five real council votes from San Antonio or Austin. Read both sides, cast your vote, then see what council did.">
      {at === 0 && !mine && (
        <div className="switch" role="group" aria-label="City">
          {CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === city} onClick={() => start(c)}>{c}</button>)}
        </div>
      )}
      {!done ? (
        <>
          <p className="step">If you had a seat at {city} City Hall. Vote {at + 1} of {questions.length}</p>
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
                {q.vote.tally.abstain > 0 && <><h2>Abstained</h2><p>{names('abstain')}</p></>}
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
              <p>You took a side on {answered.length} of {questions.length}. Members are in district order. Votes a member missed or abstained on are left out.</p>
              <ul className="tally">
                {members.map((m) => <li key={m.id}><span>{fullName(m)}</span><span>same on {answered.filter((a) => a.x.vote.votes[m.id] === a.pick).length} of {answered.filter((a) => ['yes', 'no'].includes(a.x.vote.votes[m.id])).length}</span></li>)}
              </ul>
            </>
          ) : <p>You weren’t sure on any of them, so there is nothing to compare. That is a fair answer.</p>}
          <p><strong>What this can’t tell you.</strong> Five votes chosen because members disagreed say very little about who represents you well. This is not a voting guide.</p>
          <p><Link href={city === 'Austin' ? '/districts#austin' : '/districts'}>Find your own district’s record</Link></p>
          <div className="answers">
            <button className="next" onClick={share}>{shared ? 'Link copied' : 'Send it to a neighbor'}</button>
            <button className="unsure" onClick={() => start(other)}>Now try {other}</button>
            <button className="unsure" onClick={() => start(city)}>Start over</button>
          </div>
        </>
      )}
      <p className="note">Your answers stay on this page. They are not saved or sent anywhere, and sharing does not include them.</p>
    </Layout>
  )
}
