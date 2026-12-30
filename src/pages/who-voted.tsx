import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CityTop } from '../components/CityTop'
import { CityShape } from '../components/CityShape'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { beforeJoining, called, CITIES, data, describe, formatDate, fullName, membersOf, result, slug, standIn, yesMeant, type City, type Position, type Vote } from '../lib/council'
import { usePlace } from '../lib/place'
import { COLOR, onWhat, setAddress, show, STATS, SUBJECTS, useAddress, useNarrow, votedPath, votesOn } from '../lib/stats'

const INK = '#15121c', PASSED = '#35d3c3', FAILED = '#ff7a1a', OTHER = '#b9b3c4', RECORD = '#a80049'
/** Same as everywhere else here: solid is yes, outlined is no. */
const FILL: Partial<Record<Position, string>> = { yes: INK, no: '#fff', abstain: '#ffe600', recused: '#ff5c9e' }
/** Nothing is drawn when someone else held the seat, or when the mayor had no tie to break. */
const blank = (v: Vote, id: string) => beforeJoining(v, id) || v.votes[id] === 'no tie'
const ORDER: Position[] = ['yes', 'no', 'abstain', 'recused', 'absent', 'on leave', 'no tie', 'unrecorded', 'before']
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']

function pen(cv: HTMLCanvasElement, w: number, h: number) {
  const k = window.devicePixelRatio || 1
  cv.width = w * k; cv.height = h * k; cv.style.width = `${w}px`; cv.style.height = `${h}px`
  const x = cv.getContext('2d')!; x.scale(k, k); return x
}
/** Draws again when the box changes width. */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null), [w, set] = useState(0)
  useEffect(() => { const el = ref.current; if (!el) return; const o = new ResizeObserver(() => set(el.clientWidth)); o.observe(el); return () => o.disconnect() }, [])
  return [ref, w] as const
}

export default function WhoVoted() {
  const { city: own, setCity: remember } = usePlace(), narrow = useNarrow(), box = useRef<HTMLDivElement>(null)
  const [city, setCity] = useState<City | null>('San Antonio'), [subject, setSubject] = useState('all'), [open, setOpen] = useState<string | null>(null), [who, setWho] = useState<string | null>(null)
  const [told, setTold] = useState(false)
  useAddress((h) => {
    if (!h) return
    const [c, ...rest] = h.split('+'), found = CITIES.find((x) => slug(x) === c)
    if (!found && c !== 'every-city') return
    setTold(true); setCity(found ?? null); if (found) remember(found); setSubject(rest.find((r) => SUBJECTS.some((s) => s.key === r)) ?? 'all'); setOpen(rest.find((r) => data.votes.some((v) => v.id === r)) ?? null); setWho(null)
  })
  // Start in the reader's own city, and follow along if they switch it at the top of the phone.
  const was = useRef<City | null>(null)
  useEffect(() => { if (!own) return; if (was.current ? was.current !== own : !told) { setCity(own); setOpen(null); setWho(null); if (was.current) setAddress(votedPath(own, subject).split('#')[1]) } was.current = own }, [own]) // eslint-disable-line react-hooks/exhaustive-deps
  const go = (c: City | null, s: string, v: string | null = null) => { setTold(true); setCity(c); if (c && c !== own) { was.current = c; remember(c) } setSubject(s); setOpen(v); if (c !== city) setWho(null); setAddress(votedPath(c, s, v ?? undefined).split('#')[1]) }
  const see = (v: string | null) => { go(city, subject, v); if (narrow) requestAnimationFrame(() => box.current?.scrollIntoView()) }
  const follow = (id: string) => setWho(who === id ? null : id)

  const votes = useMemo(() => (city ? votesOn(city, subject) : []), [city, subject]), vote = votes.find((v) => v.id === open)
  const on = subject === 'all' ? '' : ` on ${onWhat(subject)}`
  return (
    <Layout title="Who voted how" path="/who-voted" className="xc voted" description={`Every person on ${CITIES.length} Texas city councils and how they voted, one row per person. Follow one person or open any vote.`}>
      <CityTop city={city} title={`How ${city ?? 'every city'} voted`} onPick={(c) => go(c, subject)} onEvery={() => go(null, subject)}>
        <div className="picks" role="group" aria-label="Pick a subject">{SUBJECTS.map((s) => <button key={s.key} type="button" aria-pressed={s.key === subject} onClick={() => go(city, s.key)}>{s.name}</button>)}</div>
        <p className="xc-about">{city ? 'Each row is one person. Each column is one vote where someone said no. Pick a name to follow that person, or pick a vote to see what it was.' : 'Each block is one vote where someone said no. Pick a city to see how each person voted.'}</p>
        {city && <p className="more-links"><button type="button" className="link" onClick={() => go(null, subject)}>See every city at once</button></p>}
      </CityTop>
      {city ? (
        <div className="xc-in">
          <section aria-labelledby="grid">
            <h2 id="grid" className="sr">How each person voted</h2>
            <ul className="key"><li><i style={{ background: INK }} />Yes</li><li><i style={{ background: '#fff' }} />No</li><li><i style={{ background: '#ffe600' }} />Abstained</li><li><i style={{ background: '#ff5c9e' }} />Recused</li><li><i style={{ background: OTHER }} />Absent, on leave or not in the record</li><li><i style={{ background: PASSED }} />Passed</li><li><i style={{ background: FAILED }} />Failed</li></ul>
            {votes.length ? <Grid key={`${city}${subject}`} city={city} votes={votes} open={open} who={who} narrow={narrow} onVote={see} onWho={follow} /> : <p className="empty">No {city} votes{on} on file yet.</p>}
            <p className="note">Oldest on the left, newest on the right. A blank spot means someone else held that seat then{votes.some((v) => Object.values(v.votes).includes('no tie')) && ', or the mayor had no tie to break'}.{narrow && ' Slide the chart sideways to see older votes.'}</p>
            <p className="more-links"><Link href="/together">Compare any two members</Link><Link href="/votes">See votes on a district map</Link><Link href="/decisions">Search all votes</Link></p>
          </section>
          <aside aria-label="Votes" ref={box}>
            <div className="city-box" style={{ '--c': COLOR[city] } as React.CSSProperties}>
              <div className="city-box-top"><h2>{city}</h2><CityShape city={city} lines /></div>
              <div className="city-box-in" aria-live="polite">{vote ? <OneVote vote={vote} votes={votes} who={who} onWho={follow} onVote={see} /> : <List city={city} subject={subject} votes={votes} on={on} who={who} onWho={setWho} onVote={see} />}</div>
            </div>
          </aside>
        </div>
      ) : <Every subject={subject} onPick={(c, v) => { go(c, subject, v); window.scrollTo(0, 0) }} />}
    </Layout>
  )
}

function Grid({ city, votes, open, who, narrow, onVote, onWho }: { city: City; votes: Vote[]; open: string | null; who: string | null; narrow: boolean; onVote: (id: string) => void; onWho: (id: string) => void }) {
  const people = membersOf(city), [box, avail] = useWidth<HTMLDivElement>(), cv = useRef<HTMLCanvasElement>(null), [tip, setTip] = useState<{ x: number; y: number; v: Vote; i: number } | null>(null)
  const top = 26, row = narrow ? 42 : people.length > 11 ? 34 : 40, w = Math.min(30, Math.max(narrow ? 9 : 5, (avail - 8) / votes.length)), wide = Math.max(avail, w * votes.length + 8), tall = top + row * (people.length + 1)
  useEffect(() => {
    if (!cv.current || !avail) return
    const x = pen(cv.current, wide, tall), pad = w > 9 ? 2 : 1
    x.font = '600 14px Barlow, sans-serif'
    let year = '', month = '', label = -99
    votes.forEach((v, j) => {
      const L = 4 + j * w
      if (v.date.slice(0, 4) !== year) { year = v.date.slice(0, 4); if (j) { x.fillStyle = INK; x.fillRect(L - 1, top, 2, tall - top) } }
      if (v.date.slice(0, 7) !== month) { month = v.date.slice(0, 7); if (L - label >= 84 && L + 74 < wide) { label = L; x.fillStyle = INK; x.fillText(`${MONTHS[Number(month.slice(5)) - 1]} ${year}`, L + 4, 18) } }
      x.fillStyle = v.passed ? PASSED : FAILED; x.fillRect(L + pad / 2, top + 8, w - pad, row - 16)
      people.forEach((p, i) => {
        if (blank(v, p.id)) return
        const Y = top + row * (i + 1) + 4, z = v.votes[p.id]
        x.globalAlpha = who && who !== p.id && v.id !== open ? 0.22 : 1
        x.fillStyle = FILL[z] ?? OTHER; x.fillRect(L + pad / 2, Y, w - pad, row - 8)
        if (z === 'no') { x.strokeStyle = INK; x.lineWidth = 1; x.strokeRect(L + pad / 2 + 0.5, Y + 0.5, w - pad - 1, row - 9) }
        x.globalAlpha = 1
      })
    })
    const j = votes.findIndex((v) => v.id === open)
    if (j >= 0) { x.strokeStyle = RECORD; x.lineWidth = 3; x.strokeRect(4 + j * w - 1.5, top + 1.5, w + 3, tall - top - 3) }
  }, [avail, votes, open, who, narrow]) // eslint-disable-line react-hooks/exhaustive-deps
  // Start at the newest vote, or at the open one.
  useEffect(() => { const el = box.current; if (!el || !avail) return; const j = votes.findIndex((v) => v.id === open); el.scrollLeft = j < 0 ? wide : 4 + j * w - avail / 2 }, [avail, open]) // eslint-disable-line react-hooks/exhaustive-deps
  const hit = (e: React.MouseEvent) => { const b = cv.current!.getBoundingClientRect(), v = votes[Math.floor((e.clientX - b.left - 4) / w)]; return v ? { v, i: Math.min(people.length - 1, Math.floor((e.clientY - b.top - top) / row) - 1) } : null }
  return (
    <div className="grid-box">
      <div className="grid-names" style={{ gridTemplateRows: `${top}px ${row}px repeat(${people.length}, ${row}px)` }}>
        <span aria-hidden="true" /><span>Result</span>
        {people.map((p) => <button key={p.id} type="button" aria-pressed={who === p.id} onClick={() => onWho(p.id)}>{fullName(p)}</button>)}
      </div>
      <div className="grid-chart" ref={box} tabIndex={0} role="group" aria-label="Votes, oldest to newest" onClick={(e) => { const h = hit(e); if (h) onVote(h.v.id) }} onMouseMove={(e) => { const h = hit(e); setTip(h && !narrow ? { ...h, x: e.clientX, y: e.clientY } : null) }} onMouseLeave={() => setTip(null)}>
        <canvas ref={cv} role="img" aria-label={`${votes.length} votes and ${people.length} people. The same votes are in the list on this page.`} />
      </div>
      {tip && <div className="grid-tip" style={{ left: Math.min(tip.x + 16, window.innerWidth - 310), top: Math.min(tip.y + 18, window.innerHeight - 130) }}><b>{tip.v.title}</b><br />{formatDate(tip.v.date)}. {result(tip.v)}.{tip.i >= 0 && <><br />{fullName(people[tip.i])}: {blank(tip.v, people[tip.i].id) ? (tip.v.votes[people[tip.i].id] === 'no tie' ? 'no tie to break' : 'someone else held the seat') : describe(tip.v.votes[people[tip.i].id]).toLowerCase()}</>}</div>}
    </div>
  )
}

function List({ city, subject, votes, on, who, onWho, onVote }: { city: City; subject: string; votes: Vote[]; on: string; who: string | null; onWho: (id: string | null) => void; onVote: (id: string) => void }) {
  const [all, setAll] = useState(false), person = data.officials.find((o) => o.id === who)
  const n = { yes: 0, no: 0, other: 0 }
  if (who) for (const v of votes) if (!blank(v, who)) { const p = v.votes[who]; n[p === 'yes' || p === 'no' ? p : 'other']++ }
  const times = (x: number) => `${x} time${x === 1 ? '' : 's'}`, behind = STATS.filter((s) => s.votes === subject && s.cities[city].value !== null)
  return (
    <>
      <p><b>{votes.length} vote{votes.length === 1 ? '' : 's'}{on}</b></p>
      {votes.length > 0 && <select aria-label="Follow one person" value={who ?? ''} onChange={(e) => onWho(e.target.value || null)}><option value="">Follow one person</option>{membersOf(city).map((p) => <option key={p.id} value={p.id}>{fullName(p)}</option>)}</select>}
      {person && <p>Yes {times(n.yes)}, no {times(n.no)}{n.other > 0 && `, and ${times(n.other)} neither one`}. <Link href={`/members/${slug(person.id)}`}>{called(person.id)}’s own page</Link></p>}
      <ul className={all ? 'lines all' : 'lines scrolls'}>{[...votes].reverse().map((v) => { const t = who && blank(v, who) && standIn(v, who); return <li key={v.id}><button type="button" onClick={() => onVote(v.id)}><span>{v.title}<small>{formatDate(v.date)}</small></span><b>{who ? (t ? 'Someone else then' : describe(v.votes[who]).replace('Voted ', '').replace(/^./, (c) => c.toUpperCase())) : `${v.passed ? 'Passed' : 'Failed'} ${v.tally.yes}–${v.tally.no}`}</b></button></li> })}</ul>
      {votes.length > 8 && !all && <button type="button" className="xc-show-all" onClick={() => setAll(true)}>Show all {votes.length}</button>}
      {behind.length > 0 && <><h3>The numbers behind it</h3><ul className="lines">{behind.map((s) => <li key={s.key}><Link href={`/compare#${s.key}`}><span>{s.key === 'tax' ? 'Property tax on a $300,000 home' : s.name}</span><b>{show(s, city, 300000)}</b></Link></li>)}</ul></>}
    </>
  )
}

function OneVote({ vote: v, votes, who, onWho, onVote }: { vote: Vote; votes: Vote[]; who: string | null; onWho: (id: string) => void; onVote: (id: string | null) => void }) {
  const at = votes.indexOf(v), people = membersOf(v.city), others = [...(v.temporary ? [v.temporary] : []), ...(v.former ?? [])], meant = yesMeant(v)
  const name = (id: string) => others.find((o) => o.id === id)?.name ?? (data.officials.some((o) => o.id === id) ? called(id) : id)
  return (
    <>
      <div className="older"><button type="button" disabled={at === 0} onClick={() => onVote(votes[at - 1].id)}>Older</button><button type="button" disabled={at === votes.length - 1} onClick={() => onVote(votes[at + 1].id)}>Newer</button></div>
      <p>{formatDate(v.date)}</p>
      <h3>{v.title}</h3>
      <p><span className={v.passed ? 'came xc-passed' : 'came xc-failed'}>{result(v)}</span></p>
      <p>{v.description}</p>
      {!/^(Passed|Failed)\.$/.test(v.outcome) && <p>{v.outcome}</p>}
      {meant && <p>{meant}</p>}
      {v.note && <p>{v.note}</p>}
      {v.conflict && <p>{v.conflict}</p>}
      {!v.official && <p>These votes come from news coverage. The city has not posted its minutes yet.</p>}
      {ORDER.map((z) => {
        const here = people.filter((p) => v.votes[p.id] === z && !standIn(v, p.id)), then = others.filter((o) => o.vote === z)
        return here.length + then.length > 0 && <div key={z} className="cast"><b>{describe(z)}</b><div>{here.map((p) => <button key={p.id} type="button" aria-pressed={p.id === who} onClick={() => onWho(p.id)}>{fullName(p)}</button>)}{then.map((o) => <span key={o.id}>{o.name}, {v.temporary === o ? 'temporary, ' : 'then '}{o.seat}</span>)}</div></div>
      })}
      {v.said.length > 0 && <><h3>What they said</h3>{v.said.map((s, i) => <p key={i}><b>{name(s.who)}:</b> {s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}</>}
      {v.next && <><h3>What happened next</h3><p>{v.next}</p></>}
      <Sources items={v.sources} />
      <Link className="go-votes" href={`/decisions/${v.id}`}>Open this vote’s own page</Link>
      <button type="button" className="xc-show-all" onClick={() => onVote(null)}>Back to all {votes.length} votes</button>
    </>
  )
}

const T0 = Date.UTC(2024, 0, 1), T1 = Date.UTC(2027, 0, 1)
const when = (d: string) => (Date.parse(`${d}T00:00Z`) - T0) / (T1 - T0)
function Every({ subject, onPick }: { subject: string; onPick: (c: City, v: string | null) => void }) {
  return (
    <section aria-labelledby="everywhere" className="everywhere">
      <h2 id="everywhere" className="sr">Votes in every city</h2>
      <ul className="key"><li><i style={{ background: PASSED }} />Passed</li><li><i style={{ background: FAILED }} />Failed</li></ul>
      <div className="axis" aria-hidden="true"><div>{[2024, 2025, 2026].map((y, i) => <span key={y} style={{ left: `${((i + 0.5) / 3) * 100}%` }}>{y}</span>)}</div></div>
      <ul className="city-rows">{[...CITIES].sort().map((c) => <EveryRow key={c} city={c} votes={votesOn(c, subject)} onPick={onPick} />)}</ul>
      <p className="note">How far back the votes go depends on the city. An empty stretch can mean those meetings haven’t been read yet.</p>
    </section>
  )
}
function EveryRow({ city, votes, onPick }: { city: City; votes: Vote[]; onPick: (c: City, v: string | null) => void }) {
  const [box, w] = useWidth<HTMLDivElement>(), cv = useRef<HTMLCanvasElement>(null), H = 48
  const size = (n: number) => Math.min(9, 42 / n)
  useEffect(() => {
    if (!cv.current || !w) return
    const x = pen(cv.current, w, H), bw = Math.max(2.4, Math.min(7, w / 125)), days = new Map<string, Vote[]>()
    for (const v of votes) days.set(v.date, [...(days.get(v.date) ?? []), v])
    days.forEach((day, d) => day.forEach((v, j) => { const h = size(day.length); x.fillStyle = v.passed ? PASSED : FAILED; x.fillRect(3 + when(d) * (w - 6) - bw / 2, H - 3 - (j + 1) * h, bw, Math.max(1.5, h - 1.2)) }))
  }, [w, votes])
  const click = (e: React.MouseEvent) => {
    if (!votes.length) return onPick(city, null)
    const b = box.current!.getBoundingClientRect(), x = (e.clientX - b.left - 3) / (b.width - 6)
    const near = votes.reduce((m, v) => (Math.abs(when(v.date) - x) < Math.abs(when(m.date) - x) ? v : m)), day = votes.filter((v) => v.date === near.date)
    onPick(city, day[Math.max(0, Math.min(day.length - 1, Math.floor((b.bottom - 3 - e.clientY) / size(day.length))))].id)
  }
  return <li><div className="city-row"><button type="button" className="nm" onClick={() => onPick(city, null)}>{city}</button><div className="xc-track dark" ref={box} onClick={click}><canvas ref={cv} role="img" aria-label={`${votes.length} votes in ${city}`} /></div></div></li>
}
