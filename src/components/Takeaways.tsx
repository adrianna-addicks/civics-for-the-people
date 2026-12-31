import Link from 'next/link'
import { useEffect, useState } from 'react'
import { byCity, called, cityClass, data, fullName, slug, ONLY_CAST } from '../lib/council'
import { isUp, UP } from '../lib/elections'
import { LIMITS, TERMS } from '../lib/terms'
import { Sources } from './Sources'
import { takeaways } from '../lib/takeaways'

/** What to remember about one member, in bullets that can be copied and taken along. */
export function Takeaways({ id, level: H = 'h3' }: { id: string; level?: 'h2' | 'h3' }) {
  const member = data.officials.find((o) => o.id === id)!, { points, stands, facts, joined } = takeaways(id)
  const t = TERMS[id], mayor = member.seat === 'Mayor'
  const listName = joined ? 'Newest votes since joining council' : 'Five key votes'
  const reasons = stands.filter((s) => s.why)
  const total = byCity(member.city).length
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => setState('idle'), [id])
  const text = () => [
    `${fullName(member)}, ${member.city} City Council`, '',
    `• ${mayor ? 'Before this job' : 'Before council'}: ${t.before}`, `• ${mayor ? 'Mayor' : 'On council'} since ${t.since}. Term: ${t.term.toLowerCase()}. Ends: ${t.ends}. Terms left after this one: ${t.left}.`, `• ${t.note}`, '',
    `${listName}:`, ...stands.map((s) => `• ${s.word} ${s.link} ${s.about}. It ${s.vote.passed ? 'passed' : 'failed'}.${s.why ? ` Reason given: ${s.why}` : ''}`), '',
    'Voting summary:', ...points.map((p) => `• ${p.lead} ${p.rest}${p.votes ? ` ${p.votes.map((v) => v.title).join('; ')}.` : ''}`), '',
    `A count of who said yes, who said no and who sat it out on ${total} votes. ${window.location.origin}/members/${slug(id)}`,
  ].join('\n')
  const copy = async () => { try { await navigator.clipboard.writeText(text()); setState('copied') } catch { setState('failed') } }
  return (
    <div className={`take ${cityClass(member.city)}`}>
      <H className="take-head">What to know about {fullName(member)}</H>
      <p className="before"><strong>{mayor ? 'Before this job' : 'Before council'}:</strong> {t.before}</p>
      <dl className="stats terms">
        <div><dt>{mayor ? 'Mayor since' : 'On council since'}</dt><dd>{t.since}</dd></div>
        <div><dt>Current term</dt><dd>{t.term}</dd></div>
        <div><dt>This term ends</dt><dd>{t.ends}</dd></div>
        <div><dt>Terms left after this</dt><dd>{t.left}</dd></div>
      </dl>
      <p className="term-note">{t.note}{t.unsure && <> Know for sure? <Link href="/report">Send a correction</Link>.</>}{isUp(member) && <> <Link href={`/elections#${slug(member.city)}`}>This seat is on the ballot {UP[member.city]!.on.day.replace(/^\w+, /, '')}.</Link></>}</p>
      <details key={`${id}-limits`}><summary><span>How term limits work in {member.city}</span></summary><div className="limits"><p>{LIMITS[member.city].text}</p><Sources items={[...LIMITS[member.city].sources, ...t.sources]} /></div></details>

      <table className="card-votes">
        <caption>{listName}</caption>
        <thead><tr><th scope="col">What council voted on</th><th scope="col">{called(id)}</th><th scope="col">Result</th></tr></thead>
        <tbody>{stands.map((s) => (
          <tr key={s.vote.id}>
            <th scope="row"><Link href={`/decisions/${s.vote.id}`}>{s.title}</Link></th>
            <td><b className={s.word === 'Yes' ? 'say-yes' : s.word === 'No' ? 'say-no' : 'say-none'}>{s.word}</b></td>
            <td><b className={s.vote.passed ? 'did-pass' : 'did-fail'}>{s.vote.passed ? 'Passed' : 'Failed'}</b></td>
          </tr>
        ))}</tbody>
      </table>
      {reasons.length > 0 && <details key={id}><summary><span>Why {called(id)} voted that way</span></summary><ul>{reasons.map((s) => <li key={s.vote.id}><strong>{s.title}: {s.word.toLowerCase()}.</strong> {s.why}</li>)}</ul></details>}

      <p className="take-sub">Voting summary</p>
      <dl className="stats">
        <div><dt>Went their way</dt><dd>{facts.won}</dd></div>
        {facts.close && <div><dt>Close ones that went their way</dt><dd>{facts.close}</dd></div>}
        <div><dt>{facts.alone.length === 1 ? 'Time' : 'Times'} no one else voted the same way</dt><dd>{facts.alone.length}</dd></div>
      </dl>
      <dl className="ends">
        <div><dt>Votes most like</dt><dd>{facts.most}</dd></div>
        <div><dt>Votes least like</dt><dd>{facts.least}</dd></div>
        {facts.best && <div><dt>Went their way most on</dt><dd>{facts.best}</dd></div>}
        {facts.worst && <div><dt>Went their way least on</dt><dd>{facts.worst}</dd></div>}
      </dl>
      {facts.alone.length > 0 && <details key={`${id}-alone`}><summary><span>{facts.alone.length === 1 ? 'The vote' : `The ${facts.alone.length} votes`} where no one else voted like {called(id)}</span></summary><ul>{facts.alone.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}>{v.title}</Link></li>)}</ul></details>}
      <p className="take-foot">
        <button onClick={copy}>{state === 'copied' ? 'Copied' : 'Copy this summary'}</button>
        <span aria-live="polite">{state === 'copied' ? <span className="sr">Copied</span> : state === 'failed' ? 'Copying is blocked in this browser. Select the text instead.' : ''}</span>
      </p>
      <p className="note">{joined ? `Most of this council’s five key votes came before ${called(id)} joined, so this shows votes since then.` : 'Everyone on this council gets the same five votes. This site picked them because they involve big money, taxes or subjects that reach many residents. They are not a ranking.'} This is a count of who said yes, who said no and who sat it out. If nobody said no, it’s not here. {ONLY_CAST} Reasons are paraphrased, and some votes have none on file.</p>
    </div>
  )
}
