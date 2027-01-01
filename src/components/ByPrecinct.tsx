import Link from 'next/link'
import { useEffect, useState } from 'react'
import { councilVote } from '../lib/ballot'
import { called, cityClass, describe, districtName, districtNumber, isAtLarge, isMayor, kindOf, membersOf, seatVote, slug, standIn, type City } from '../lib/council'
import { BY_DISTRICT, picksOf, PRECINCTS, SHAPES, type PrecinctFile } from '../lib/precincts'
import { Sources } from './Sources'

const n = (x: number) => x.toLocaleString('en-US')
const pct = ([a, b]: [number, number]) => (a / (a + b)) * 100
/** Rounds to a whole number, except near 50%, where rounding would hide who was ahead. */
const show = (r: [number, number]) => { const p = pct(r); return p > 49 && p < 51 && r[0] !== r[1] ? p.toFixed(1) : String(Math.round(p)) }
const are = (x: number) => (x === 1 ? 'district' : 'districts')
const list = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} and ${x[x.length - 1]}`)
/** Darker means more of the people who answered said yes. */
const STEPS = [{ to: 30, says: 'Under 30%' }, { to: 40, says: '30 to 40%' }, { to: 50, says: '40 to 50%' }, { to: 60, says: '50 to 60%' }, { to: 70, says: '60 to 70%' }, { to: 101, says: '70% or more' }]
const step = (y: number, no: number) => (y < 0 || y + no === 0 ? 'few' : `s${STEPS.findIndex((x) => pct([y, no]) < x.to)}`)

/** How each precinct voted, on a map, and each council district next to its own member. */
export function ByPrecinct({ city, picked, onPick }: { city: City; picked: string | null; onPick: (key: string) => void }) {
  const picks = picksOf(city), now = picks.find((x) => x.key === picked) ?? picks[0], eid = now?.q.election
  const [file, setFile] = useState<{ id: string; f: PrecinctFile } | null>(null), [failed, setFailed] = useState(false), [near, setNear] = useState<number | null>(null)
  useEffect(() => {
    setNear(null); setFailed(false)
    if (!eid) return
    let live = true
    fetch(`/precincts/${eid}.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then((f) => { if (live) setFile({ id: eid, f }) }).catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [eid])
  if (!now) return null
  const { q, ask, key } = now, sum = BY_DISTRICT[eid!], c = sum.asks[key], info = PRECINCTS[eid!], f = file?.id === eid ? file.f : null, v = f?.asks[key]
  const vote = councilVote(q), members = membersOf(city), citywide = vote ? members.filter((m) => isMayor(m.id) || isAtLarge(m)) : []
  const rows = sum.districts.map((d, i) => ({ d, r: c.rows[i], i })).filter((x) => x.r[0] + x.r[1] > 0), close = rows.filter((x) => c.close.includes(x.i)).length, yes = rows.filter((x) => !c.close.includes(x.i) && x.r[0] > x.r[1]).length, tied = rows.filter((x) => !c.close.includes(x.i) && x.r[0] === x.r[1]).length, no = rows.length - yes - close - tied
  const big = v ? v.y.map((y, i) => [y, v.n[i]] as [number, number]).filter(([y, no]) => y >= 0 && y + no >= 10) : [], more = big.filter(([y, no]) => y > no).length
  const say = (i: number) => { const w = f!.where[i]; return `Precinct ${f!.names[i]}${w ? `, ${w.includes('/') ? `in Districts ${list(w.split('/'))}` : `District ${w}`}` : ''}` }
  const total = c.split[0] + c.split[1], part = (total / (ask.yes + ask.no)) * 100, order = f ? f.names.map((x, i) => [x, i] as const).sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })) : []
  return (
    <section aria-labelledby="by-precinct" id="precincts" className={`precincts ${cityClass(city)}`}>
      <h2 id="by-precinct">Precinct by precinct</h2>
      {picks.length > 1 && (picks.length <= 3
        ? <div className="picks" role="group" aria-label="Pick a question">{picks.map((x) => <button key={x.key} type="button" aria-pressed={x === now} onClick={() => onPick(x.key)}>{x.q.asks.length > 1 ? x.ask.name : x.q.title}</button>)}</div>
        : <p className="only"><label>Question <select value={key} onChange={(e) => onPick(e.target.value)}>{picks.map((x) => <option key={x.key} value={x.key}>{x.q.asks.length > 1 ? x.ask.name : x.q.title}</option>)}</select></label></p>)}
      <p className="xc-about" aria-live="polite">{v && <b>{more === big.length ? `More people said yes than no in all ${n(big.length)} precincts.` : more === 0 ? `More people said no than yes in all ${n(big.length)} precincts.` : `More people said yes than no in ${n(more)} of ${n(big.length)} precincts.`} </b>}{q.about}</p>
      <div className="precinct-in">
        <div className="precinct-map">
          {f && v ? <svg viewBox={`-8 -8 ${f.box[0] + 16} ${f.box[1] + 16}`} role="img" aria-label={`Map of ${city}’s voting precincts. Darker precincts had more people say yes.`} onMouseLeave={() => setNear(null)}>
            <defs><pattern id="few" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fff" /><rect width="3" height="12" fill="#b5afc2" /></pattern></defs>
            <g className="pcts" fillRule="evenodd">{f.shapes.map((p, i) => p && <path key={i} d={p} className={step(v.y[i], v.n[i])} onMouseEnter={() => setNear(i)} onClick={() => setNear(i)} />)}</g>
            <g className="lines" aria-hidden="true">{f.lines.map((l) => <path key={l.d} d={l.p} />)}</g><g className="lines top" aria-hidden="true">{f.lines.map((l) => <path key={l.d} d={l.p} />)}</g>
            {f.lines.map((l) => <text key={l.d} x={l.x} y={l.y + 11} aria-hidden="true">{l.d}</text>)}
            {near !== null && f.shapes[near] && <path className="near" d={f.shapes[near]} />}
          </svg> : <p className="loading">{failed ? 'The map didn’t load. The district totals still work.' : 'Loading the map.'}</p>}
          <ul className="steps" aria-label="Share who said yes">{STEPS.map((x, i) => <li key={x.to}><i className={`s${i}`} />{x.says}</li>)}<li><i className="few" />Fewer than 10 votes</li></ul>
          {f && v && <div className="one-pct">
            <label>Find a precinct <select value={near ?? ''} onChange={(e) => setNear(e.target.value === '' ? null : +e.target.value)}><option value="">Pick a number</option>{order.map(([x, i]) => <option key={i} value={i}>{x}</option>)}</select></label>
            <p aria-live="polite">{near === null ? 'Your precinct number is on your voter registration card.' : <><b>{say(near)}.</b> {v.y[near] < 0 ? 'Fewer than 10 people answered this one.' : v.y[near] + v.n[near] === 0 ? 'Nobody there answered this one.' : `${n(v.y[near])} yes, ${n(v.n[near])} no. That’s ${show([v.y[near], v.n[near]])}% yes.`}</>}</p>
          </div>}
        </div>
        <div>
          <h3 className="by-d">{yes === rows.length ? `All ${rows.length} districts voted yes` : no === rows.length ? `All ${rows.length} districts voted no` : list([yes && `${yes} ${are(yes)} voted yes`, no && `${no} ${yes ? '' : `${are(no)} `}voted no`, tied && `${tied} tied`, close && `${close} ${yes || no ? '' : `${are(close)} `}${close === 1 ? 'is' : 'are'} too close to say`].filter(Boolean) as string[])}</h3>
          {vote && <p className="by-petition">Council voted {q.did}. People voted on the idea itself. So if a member and their district don’t match, it doesn’t mean they disagreed.</p>}
          <ul className={`district-rows${rows.length > 6 ? ' tight' : ''}`}>{rows.map(({ d, r, i }) => { const m = vote && members.find((x) => !isMayor(x.id) && !isAtLarge(x) && districtName(city, districtNumber(x)) === d), p = m && seatVote(vote, m.id), who = m && standIn(vote, m.id)?.name; return (
            <li key={d}>
              <div className="district-who"><h4>District {d}</h4>{m && p && <p>{who ?? <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link>} <span className={`cast-as ${kindOf(p)}`}>{describe(p)}</span></p>}</div>
              <div><span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct(r)}%` }} /></span><p className="said"><b>{show(r)}% yes</b><small>{n(r[0])} yes, {n(r[1])} no{c.close.includes(i) ? '. Too close to say' : r[0] === r[1] ? '. An exact tie' : ''}{info.turnout ? `. ${Math.round((info.turnout[i][0] / info.turnout[i][1]) * 100)}% of voters turned out` : ''}</small></p></div>
            </li>) })}</ul>
          {citywide.length > 0 && <p className="note"><b>Elected by the whole city, so not in a district:</b> {citywide.map((m, i) => <span key={m.id}>{i > 0 && ', '}<Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link> ({describe(seatVote(vote!, m.id)).toLowerCase()})</span>)}.</p>}
        </div>
      </div>
      <details className="how-pct"><summary>How these were counted</summary>
        <p>{info.how}</p>
        {sum.split > 0 && total > 0 && <p>{sum.split === 1 ? 'One precinct is' : `${sum.split} precincts are`} in more than one council district, and the count doesn’t say which votes came from which side. {sum.split === 1 ? 'It’s' : 'They’re'} on the map but not in the district totals. That’s {n(total)} of {n(ask.yes + ask.no)} votes{part >= 1 ? `, or ${Math.round(part)}%` : ''}.</p>}
        {close > 0 && <p>“Too close to say” means the district is nearly tied, or the precincts on its edge could change who was ahead.</p>}
        {info.missing && <p>These leave out the {n(c.elsewhere[0] + c.elsewhere[1])} votes from {info.missing}.</p>}
        {c.elsewhere[1] === -1 && <p>The county’s precinct file has one more no vote than the city’s official count.</p>}
        {eid === 'lub-24n' && <p>The county’s precinct file has three more yes votes and two more no votes than the city’s official count.</p>}
        {eid === 'lub-24m' && <p>The city’s official count has one more yes vote than the county’s precinct file.</p>}
        <p>Where fewer than 10 people answered, this site doesn’t show how they voted, and those precincts aren’t in the count at the top. <a href={`/precincts/${eid}.csv`} download>Download every precinct’s count</a></p>
        <Sources items={[...info.sources, SHAPES]} />
      </details>
    </section>
  )
}
