import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { Threads } from '../components/Threads'
import { topicsOf, enough, byCity, called, CITIES, cityClass, data, describe, formatDate, membersOf, sharedVotes, slug, type City, type Vote } from '../lib/council'
import { CitySwitch } from '../components/PickCity'
import { usePlace } from '../lib/place'

const took = (p?: string) => p === 'yes' || p === 'no' || p === 'abstain'
const percent = (p: { same: number; shared: number }) => (p.shared ? Math.round((p.same / p.shared) * 100) : null)

const GROUPS: [string, (n: number) => boolean][] = [
  ['Usually votes the same', (n) => n >= 75],
  ['Votes the same at least half the time', (n) => n >= 50 && n < 75],
  ['Votes differently more often than not', (n) => n < 50],
]
const names = (ids: string[]) => { const n = ids.map(called); return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` }

export default function Together() {
  const { city: home, member: own, setCity: remember } = usePlace()
  const [city, setCity] = useState<City>('San Antonio')
  const [who, setWho] = useState('Jones')
  const [other, setOther] = useState<string | null>(null)
  const [topic, setTopic] = useState<string | null>(null)

  // Addresses: #castillo opens a member. #castillo+galvan opens a pair.
  useEffect(() => {
    const read = () => {
      const [a, b] = decodeURIComponent(window.location.hash.slice(1)).split('+').map((s) => data.officials.find((o) => slug(o.id) === s))
      if (!a) return
      setCity(a.city); setWho(a.id); setTopic(null)
      setOther(b && b.city === a.city && b.id !== a.id ? b.id : null)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const start = (c: City) => { setCity(c); setWho(membersOf(c)[0].id); setOther(null); setTopic(null) }
  useEffect(() => { if (home && !window.location.hash) { start(home); if (own) setWho(own) } }, [home, own])

  const address = (a: string, b: string | null) => window.history.replaceState(window.history.state, '', `#${slug(a)}${b ? `+${slug(b)}` : ''}`)
  const pick = (id: string) => { setWho(id); setOther(null); address(id, null) }
  const show = (id: string | null) => { setOther(id); address(who, id) }
  const compare = (a: string, b: string) => {
    setWho(a); setOther(b); setTopic(null); address(a, b)
    window.setTimeout(() => document.getElementById('pair')?.scrollIntoView({ block: 'center' }), 80)
  }

  const members = membersOf(city), all = useMemo(() => byCity(city), [city])
  const topics = topicsOf(all)
  const votes = topic ? all.filter((v) => v.topic === topic) : all
  const row = members.filter((m) => m.id !== who).map((m) => ({ id: m.id, ...sharedVotes(who, m.id, votes) })).sort((a, b) => (percent(b) ?? -1) - (percent(a) ?? -1) || b.shared - a.shared)
  const few = row.filter((r) => r.shared > 0 && r.shared < enough(votes)), all1 = few.length > 0 && row.every((r) => r.shared < enough(votes))
  const rated = all1 ? few : row.filter((r) => r.shared >= enough(votes))
  const rate = (r: { same: number; shared: number }) => r.same / r.shared
  const most = rated.filter((r) => rate(r) === rate(rated[0])), least = rated.filter((r) => rate(r) === rate(rated[rated.length - 1]))
  const about = topic ? `votes on ${topic === '911 dispatch' ? topic : topic.toLowerCase()}` : 'votes'

  return (
    <Layout title="Compare members" path="/together" className={`together ${cityClass(city)}`} description="Pick a council member and see who usually votes the same way, who doesn’t, and where they voted differently.">
      <h1>Compare members</h1>
      <CitySwitch city={city} onPick={(c) => { start(c); remember(c); window.history.replaceState(window.history.state, '', window.location.pathname) }} />

      <section aria-labelledby="pick">
        <h2 id="pick">Pick a council member</h2>
        <div className="faces" role="group" aria-label="Council member">{members.map((m) => <button key={m.id} aria-pressed={m.id === who} onClick={() => pick(m.id)}><small>{m.seat === 'Mayor' ? 'Citywide' : m.seat}</small>{called(m.id)}</button>)}</div>
      </section>

      <section aria-labelledby="answer" className="answer">
        <h2 id="answer" aria-live="polite">{rated.length === 0 ? <>{called(who)} did not take a position on any of these votes.</> : all1 ? <>{called(who)} has only {rated[0].shared === 1 ? 'one vote' : `${Math.max(...rated.map((r) => r.shared))} votes`} here so far. That is too few to compare.</> : most.length === rated.length ? <>{called(who)} matched everyone equally often on these votes.</> : <><span>{rate(most[0]) < 0.5 ? <>{called(who)} has no close match. The nearest is</> : <>{called(who)} votes most like</>} <b>{names(most.map((r) => r.id))}</b>.</span> <span>Least like <b>{names(least.map((r) => r.id))}</b>.</span></>}</h2>
        <p className="only"><label>Count <select value={topic ?? ''} onChange={(e) => { setTopic(e.target.value || null); setOther(null) }}><option value="">all {all.length} votes</option>{topics.map((t) => <option key={t} value={t}>only {t.toLowerCase()} ({all.filter((v) => v.topic === t).length})</option>)}</select></label>{votes.length < 10 && <span> This is a small number of votes, so it may not show a pattern.</span>}</p>
        {rated.length > 0 && <><p className="duo-key"><span><i className="yes-same" /> Times they voted the same</span> <span><i className="not-same" /> Times they voted differently</span></p>
        <p className="hint">Choose any name to see the votes.</p></>}
        {(all1 ? [['', () => true] as (typeof GROUPS)[number]] : GROUPS).map(([name, fits]) => { const group = rated.filter((r) => fits(rate(r) * 100)); return group.length > 0 && (
          <div key={name} className="matches">
            <h3>{all1 ? 'Votes so far' : name}</h3>
            <ul>{group.map((r) => { const open = other === r.id, not = r.shared - r.same; return (
              <li key={r.id} id={open ? 'pair' : undefined}>
                <button aria-expanded={open} onClick={() => show(open ? null : r.id)}>
                  <span className="name">{called(r.id)}</span>
                  <span className="duo">
                    {r.same > 0 && <span className="yes-same" style={{ flexGrow: r.same }}><b>{r.same}</b></span>}
                    {not > 0 && <span className="not-same" style={{ flexGrow: not }}><b>{not}</b></span>}
                  </span>
                  <span className="sr">{r.same} the same, {not} different</span>
                </button>
                {open && <Pair a={who} b={r.id} votes={votes} topics={topic ? [] : topics} />}
              </li>
            ) })}</ul>
          </div>
        ) })}
        {few.length > 0 && !all1 && <p className="note">Not enough votes together yet to compare with {names(few.map((r) => r.id))}.</p>}
        <p className="note">This is a count of who said yes, who said no and who sat it out{topic ? ` on ${about}` : ""}. If nobody said no, it’s not here. Votes either one missed are left out. An abstention matches only another abstention. Voting alike does not show that people worked together.</p>
      </section>

      <section aria-labelledby="whole" className="whole">
        <h2 id="whole">Compare the whole council</h2>
        <details className="view-grid"><summary><span>Show a table</span></summary>
          <p className="lede">Find one name on the left and one along the top. The number is how often they voted the same way, out of 100. Darker means more often. Click a square to see the votes.</p>
          <div className="grid-wrap"><table className="everyone-grid">
            <thead><tr><td />{members.map((m) => <th scope="col" key={m.id}><span>{called(m.id)}</span></th>)}</tr></thead>
            <tbody>{members.map((m) => <tr key={m.id}><th scope="row">{called(m.id)}</th>{members.map((n) => {
              if (m.id === n.id) return <td key={n.id} className="self" aria-label="Same person" />
              const s = sharedVotes(m.id, n.id, all), p = s.shared < enough(all) ? null : percent(s)
              return <td key={n.id}>{p === null ? <span className="none">–</span> : <button style={{ background: shade(p), color: p >= 60 ? '#fff' : '#15121c' }} title={`${called(m.id)} and ${called(n.id)}: ${s.same} of ${s.shared}`} aria-label={`${called(m.id)} and ${called(n.id)}, same vote ${s.same} of ${s.shared} times`} onClick={() => compare(m.id, n.id)}>{p}</button>}</td>
            })}</tr>)}</tbody>
          </table></div>
          <p className="shade-key"><span>Less often</span>{[0, 25, 50, 75, 100].map((p) => <i key={p} style={{ background: shade(p), color: p >= 60 ? '#fff' : '#15121c' }}>{p}</i>)}<span>More often</span></p>
        </details>
        <details><summary><span>Show a network diagram</span></summary>
          <Threads key={city} members={members} votes={all} selected={null} onSelect={(id) => { if (id) { pick(id); document.getElementById('pick')?.scrollIntoView() } }} />
        </details>
      </section>
    </Layout>
  )
}

/** One color from light to dark. It shows how often, not good or bad. */
const shade = (p: number) => { const t = p / 100, mix = (a: number, b: number) => Math.round(a + (b - a) * t); return `rgb(${mix(244, 62)} ${mix(240, 20)} ${mix(250, 110)})` }

/** Every vote two members both took a side on, opened under the name you clicked. */
function Pair({ a, b, votes, topics }: { a: string; b: string; votes: Vote[]; topics: string[] }) {
  const both = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  const same = both.filter((v) => v.votes[a] === v.votes[b]), split = both.filter((v) => v.votes[a] !== v.votes[b])
  const by = topics.map((t) => ({ t, of: both.filter((v) => v.topic === t).length, same: same.filter((v) => v.topic === t).length })).filter((x) => x.of > 0)
  const word = (v: Vote, id: string) => describe(v.votes[id]).replace('Voted ', '').toLowerCase()
  const Row = ({ v }: { v: Vote }) => <li><Link href={`/decisions/${v.id}`}>{v.title}</Link><span>{v.votes[a] === v.votes[b] ? `Both ${v.votes[a] === 'abstain' ? 'abstained' : `voted ${v.votes[a]}`}.` : <><b>{called(a)}:</b> {word(v, a)}. <b>{called(b)}:</b> {word(v, b)}.</>} {formatDate(v.date)}</span></li>
  return (
    <div className="versus">
      <p className="sum">{called(a)} and {called(b)} voted the same {same.length === 1 ? 'once' : `${same.length} times`} and differently {split.length === 1 ? 'once' : `${split.length} times`}.</p>
      {split.length > 0 && <><h4>Votes where they differed</h4><ul className="pair-votes">{split.slice(0, 4).map((v) => <Row key={v.id} v={v} />)}</ul></>}
      {split.length > 4 && <details><summary><span>Show the other {split.length - 4}</span></summary><ul className="pair-votes">{split.slice(4).map((v) => <Row key={v.id} v={v} />)}</ul></details>}
      {same.length > 0 && <details><summary><span>Votes where they matched ({same.length})</span></summary><ul className="pair-votes">{same.map((v) => <Row key={v.id} v={v} />)}</ul></details>}
      {by.length > 1 && <details><summary><span>Count by subject</span></summary><ul className="by-subject">{by.map((x) => <li key={x.t}><span>{x.t}</span><span>same {x.same} of {x.of}</span></li>)}</ul></details>}
      <p className="pair-links"><Link href={`/members/${slug(a)}`}>{called(a)}’s record</Link> <Link href={`/members/${slug(b)}`}>{called(b)}’s record</Link></p>
    </div>
  )
}
