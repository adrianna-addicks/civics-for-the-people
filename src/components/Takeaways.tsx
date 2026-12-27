import Link from 'next/link'
import { useEffect, useState } from 'react'
import { byCity, called, data, fullName, slug } from '../lib/council'
import { takeaways } from '../lib/takeaways'

/** What to remember about one member, in bullets that can be copied and taken along. */
export function Takeaways({ id, level: H = 'h3' }: { id: string; level?: 'h2' | 'h3' }) {
  const member = data.officials.find((o) => o.id === id)!, { points, stands } = takeaways(id)
  const total = byCity(member.city).length
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => setState('idle'), [id])
  const text = () => [
    `${fullName(member)}, ${member.city} City Council`, '',
    'Five big votes:', ...stands.map((s) => `• ${s.word} ${s.link} ${s.about}. It ${s.vote.passed ? 'passed' : 'failed'}.${s.why ? ` Reason given: ${s.why}` : ''}`), '',
    'The pattern:', ...points.map((p) => `• ${p.lead} ${p.rest}${p.votes ? ` ${p.votes.map((v) => v.title).join('; ')}.` : ''}`), '',
    `Based on ${total} votes where members disagreed. ${window.location.origin}/members/${slug(id)}`,
  ].join('\n')
  const copy = async () => { try { await navigator.clipboard.writeText(text()); setState('copied') } catch { setState('failed') } }
  return (
    <div className="take">
      <H className="take-head">What to know about {fullName(member)}</H>
      <div className="take-cols">
        <div>
          <p className="take-sub">Five big votes</p>
          <ul>{stands.map((s) => <li key={s.vote.id}><b className={s.word === 'Yes' ? 'say-yes' : s.word === 'No' ? 'say-no' : 'say-none'}>{s.word}</b> <span>{s.link} <Link href={`/decisions/${s.vote.id}`}>{s.about}</Link>. It {s.vote.passed ? 'passed' : 'failed'}.{s.why && <em>Reason given: {s.why}</em>}</span></li>)}</ul>
        </div>
        <div>
          <p className="take-sub">The pattern</p>
          <ul className="dots">{points.map((p) => <li key={p.lead}><strong>{p.lead}</strong> {p.rest}{p.votes && <> {p.votes.map((v, i) => <span key={v.id}>{i > 0 && '; '}<Link href={`/decisions/${v.id}`}>{v.title}</Link></span>)}.</>}</li>)}</ul>
        </div>
      </div>
      <p className="take-foot">
        <button onClick={copy}>{state === 'copied' ? 'Copied' : 'Copy these points'}</button>
        <span aria-live="polite">{state === 'copied' ? <span className="sr">Copied</span> : state === 'failed' ? 'Copying is blocked in this browser. Select the text instead.' : ''}</span>
      </p>
      <p className="note">Everyone on this council gets the same five votes and the same questions. Counts come from {total} votes where members disagreed, not a full record. Most council votes are unanimous. Reasons are paraphrased and shown when one is on file. Sources are on each vote’s page.</p>
    </div>
  )
}
