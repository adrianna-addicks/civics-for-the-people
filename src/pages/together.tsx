import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { Threads } from '../components/Threads'
import { byCity, called, CITIES, cityClass, data, describe, formatDate, membersOf, sharedVotes, slug, type City, type Vote } from '../lib/council'
import { usePlace } from '../lib/place'

type View = 'one' | 'grid' | 'web'
const VIEWS: [View, string, string][] = [
  ['one', 'One member', 'See who votes with them'],
  ['grid', 'Everyone in a grid', 'Every pair, side by side'],
  ['web', 'Everyone in a web', 'Lines join people who vote alike'],
]
const took = (p?: string) => p === 'yes' || p === 'no' || p === 'abstain'
const percent = (p: { same: number; shared: number }) => (p.shared ? Math.round((p.same / p.shared) * 100) : null)

export default function Together() {
  const { city: home, setCity: remember } = usePlace()
  const [city, setCity] = useState<City>('San Antonio')
  const [view, setView] = useState<View>('one')
  const [who, setWho] = useState('Jones')
  const [other, setOther] = useState<string | null>(null)
  const [topic, setTopic] = useState<string | null>(null)

  // Addresses: #castillo opens a member. #castillo+galvan opens a pair.
  useEffect(() => {
    const read = () => {
      const [a, b] = decodeURIComponent(window.location.hash.slice(1)).split('+').map((s) => data.officials.find((o) => slug(o.id) === s))
      if (!a) return
      setCity(a.city); setWho(a.id); setView('one'); setTopic(null)
      setOther(b && b.city === a.city && b.id !== a.id ? b.id : null)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const start = (c: City) => { setCity(c); setWho(membersOf(c)[0].id); setOther(null); setTopic(null) }
  useEffect(() => { if (home && !window.location.hash) start(home) }, [home])

  const address = (a: string, b: string | null) => window.history.replaceState(window.history.state, '', `#${slug(a)}${b ? `+${slug(b)}` : ''}`)
  const pick = (id: string) => { setWho(id); setOther(null); address(id, null) }
  const compare = (a: string, b: string) => {
    setWho(a); setOther(b); setView('one'); address(a, b)
    window.setTimeout(() => { const el = document.getElementById('pair'); const r = el?.getBoundingClientRect(); if (r && (r.top < 0 || r.top > window.innerHeight * 0.6)) el!.scrollIntoView({ block: 'start' }) }, 60)
  }

  const members = membersOf(city), all = useMemo(() => byCity(city), [city])
  const topics = [...new Set(all.map((v) => v.topic).filter((t): t is string => !!t))]
  const votes = topic ? all.filter((v) => v.topic === topic) : all
  const row = members.filter((m) => m.id !== who).map((m) => ({ id: m.id, ...sharedVotes(who, m.id, votes) })).sort((a, b) => (percent(b) ?? -1) - (percent(a) ?? -1) || b.shared - a.shared)
  const rated = row.filter((r) => r.shared > 0)
  const shown = other && other !== who ? other : rated[0]?.id ?? null

  return (
    <Layout title="Who votes together?" path="/together" className={`together ${cityClass(city)}`} description="Pick a San Antonio or Austin council member and see how often every other member votes the same way, and exactly where any two of them split.">
      <h1>Who votes together?</h1>
      <p className="intro">See how often council members vote the same way, and exactly where any two of them split.</p>
      <div className="switch" role="group" aria-label="City">{CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === city} onClick={() => { start(c); remember(c); window.history.replaceState(window.history.state, '', window.location.pathname) }}>{c}</button>)}</div>

      <div className="views three" role="group" aria-label="How to look at it">{VIEWS.map(([v, name, says]) => <button key={v} className={`view-${v}`} aria-pressed={view === v} onClick={() => setView(v)}><b>{name}</b><span>{says}</span></button>)}</div>

      {view !== 'web' && <div className="topics" role="group" aria-label="Subject">{[null, ...topics].map((t) => <button key={t ?? 'all'} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t ?? 'All votes'}</button>)}</div>}

      {view === 'one' && (
        <section aria-labelledby="with">
          <div className="faces" role="group" aria-label="Council member">{members.map((m) => <button key={m.id} aria-pressed={m.id === who} onClick={() => pick(m.id)}><small>{m.seat === 'Mayor' ? 'Citywide' : m.seat}</small>{called(m.id)}</button>)}</div>
          <div className="side-by-side">
            <div>
              <h2 id="with">How often others vote with {called(who)}</h2>
              <p className="lede">{rated.length > 0 ? 'Choose a name to compare the two of them.' : `${called(who)} did not take a position on any of these votes.`}</p>
              <ol className="bars">{row.map((r) => { const n = percent(r); return (
                <li key={r.id}><button aria-pressed={r.id === shown} disabled={n === null} onClick={() => { setOther(r.id); address(who, r.id); if (window.innerWidth <= 960) window.setTimeout(() => document.getElementById('pair')?.scrollIntoView({ block: 'start' }), 60) }}>
                  <span className="name">{called(r.id)}</span>
                  <span className="bar" aria-hidden="true"><i style={{ width: `${n ?? 0}%` }} /></span>
                  <span className="count"><b>{n === null ? 'None' : `${n}%`}</b> <small>{r.same} of {r.shared} votes</small></span>
                </button></li>
              ) })}</ol>
              <p className="note">From {votes.length} {topic ? `votes on ${topic.toLowerCase()}` : 'votes'} where members disagreed. Votes either one missed are left out.{votes.length < 10 && ' That is a small number, so treat this as a hint, not proof.'} Voting alike does not show that people worked together.</p>
            </div>
            {shown && <Pair a={who} b={shown} votes={votes} topics={topic ? [] : topics} />}
          </div>
        </section>
      )}

      {view === 'grid' && (
        <section aria-labelledby="all">
          <h2 id="all">Every pair at once</h2>
          <p className="lede">Find one name on the left and one along the top. The number is how often they voted the same way, out of 100. Darker means more often. Click a square to see the votes.</p>
          <div className="grid-wrap"><table className="everyone-grid">
            <thead><tr><td />{members.map((m) => <th scope="col" key={m.id}><span>{called(m.id)}</span></th>)}</tr></thead>
            <tbody>{members.map((m) => <tr key={m.id}><th scope="row">{called(m.id)}</th>{members.map((n) => {
              if (m.id === n.id) return <td key={n.id} className="self" aria-label="Same person" />
              const s = sharedVotes(m.id, n.id, votes), p = percent(s)
              return <td key={n.id}>{p === null ? <span className="none">–</span> : <button style={{ background: shade(p), color: p >= 60 ? '#fff' : '#15121c' }} title={`${called(m.id)} and ${called(n.id)}: ${s.same} of ${s.shared}`} aria-label={`${called(m.id)} and ${called(n.id)}, same vote ${s.same} of ${s.shared} times`} onClick={() => compare(m.id, n.id)}>{p}</button>}</td>
            })}</tr>)}</tbody>
          </table></div>
          <p className="shade-key"><span>Less often</span>{[0, 25, 50, 75, 100].map((p) => <i key={p} style={{ background: shade(p), color: p >= 60 ? '#fff' : '#15121c' }}>{p}</i>)}<span>More often</span></p>
          <p className="note">From {votes.length} {topic ? `votes on ${topic.toLowerCase()}` : 'votes'} where members disagreed.{votes.length < 10 && ' That is a small number, so treat this as a hint, not proof.'} Voting alike does not show that people worked together.</p>
        </section>
      )}

      {view === 'web' && <Threads key={city} members={members} votes={all} selected={null} onSelect={(id) => { if (id) { pick(id); setView('one'); window.scrollTo(0, 0) } }} />}

      <p className="after-that"><Link href="/patterns">See how one decision affects the next</Link> <Link href={`/votes#${slug(city)}-map`}>See any vote on the district map</Link></p>
    </Layout>
  )
}

/** One color from light to dark. It shows how often, not good or bad. */
const shade = (p: number) => { const t = p / 100, mix = (a: number, b: number) => Math.round(a + (b - a) * t); return `rgb(${mix(244, 62)} ${mix(240, 20)} ${mix(250, 110)})` }

/** Two members side by side: the count, the subjects, and every vote where they split. */
function Pair({ a, b, votes, topics }: { a: string; b: string; votes: Vote[]; topics: string[] }) {
  const both = votes.filter((v) => took(v.votes[a]) && took(v.votes[b]))
  const same = both.filter((v) => v.votes[a] === v.votes[b]), split = both.filter((v) => v.votes[a] !== v.votes[b])
  const by = topics.map((t) => ({ t, of: both.filter((v) => v.topic === t).length, same: same.filter((v) => v.topic === t).length })).filter((x) => x.of > 0)
  const word = (v: Vote, id: string) => describe(v.votes[id]).replace('Voted ', '').toLowerCase()
  const Row = ({ v }: { v: Vote }) => <li><Link href={`/decisions/${v.id}`}>{v.title}</Link><span>{v.votes[a] === v.votes[b] ? `Both ${v.votes[a] === 'abstain' ? 'abstained' : `voted ${v.votes[a]}`}` : `${called(a)}: ${word(v, a)}. ${called(b)}: ${word(v, b)}.`} {formatDate(v.date)}</span></li>
  return (
    <div className="versus" id="pair" aria-live="polite">
      <h2>{called(a)} <small>and</small> {called(b)}</h2>
      <dl className="tale"><div className="same"><dt>Voted the same way</dt><dd>{same.length}</dd></div><div className="split"><dt>Split</dt><dd>{split.length}</dd></div></dl>
      {by.length > 1 && <><h3>By subject</h3><ul className="by-subject">{by.map((x) => <li key={x.t}><span>{x.t}</span><span className="bar" aria-hidden="true"><i style={{ width: `${(x.same / x.of) * 100}%` }} /></span><span>{x.same} of {x.of} the same</span></li>)}</ul></>}
      <h3>{split.length ? 'Where they split' : 'They never split'}</h3>
      {split.length > 0 ? <ul className="pair-votes">{split.slice(0, 5).map((v) => <Row key={v.id} v={v} />)}</ul> : <p>Every time both took a position, it was the same one.</p>}
      {split.length > 5 && <details key={`${a}${b}-s`}><summary><span>Show the other {split.length - 5}</span></summary><ul className="pair-votes">{split.slice(5).map((v) => <Row key={v.id} v={v} />)}</ul></details>}
      {same.length > 0 && <details key={`${a}${b}-m`}><summary><span>Where they voted the same ({same.length})</span></summary><ul className="pair-votes">{same.map((v) => <Row key={v.id} v={v} />)}</ul></details>}
      <p className="pair-links"><Link href={`/members/${slug(a)}`}>All about {called(a)}</Link> <Link href={`/members/${slug(b)}`}>All about {called(b)}</Link></p>
    </div>
  )
}
