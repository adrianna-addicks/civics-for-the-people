import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { BigPick, CompareTabs, From, HomeValue, Kinds, VotesBehind } from '../../components/BigPick'
import { CityShape } from '../../components/CityShape'
import { Layout } from '../../components/Layout'
import { cityPath, type City } from '../../lib/council'
import { usePlace } from '../../lib/place'
import { COLOR, gap, KINDS, money, ROWS, setAddress, show, stat, STATS, twoPath, useAddress, useNarrow, value, write, type Kind, type Stat } from '../../lib/stats'

const FIRST: Record<Kind, string> = { Bills: 'tax', 'City hall': 'budget', People: 'people' }

/** Round ends and steps for the line across the top. The property tax line stays put, so dragging the home value moves the cities. */
function scaleOf(s: Stat, mine: number | null): [number, number, number] {
  if (s.key === 'tax') return [0, 4000, 1000]
  const v = ROWS.map((c) => s.cities[c].value).filter((x): x is number => x !== null)
  let lo = Math.min(...v), hi = Math.max(...v)
  if (mine !== null) { hi = Math.max(hi, Math.min(mine, hi * 1.6)); lo = Math.min(lo, mine) }
  lo = s.key === 'age' ? Math.min(30, lo) : Math.min(0, lo)
  const p = 10 ** Math.floor(Math.log10((hi - lo) / 4)), step = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => (hi - lo) / x <= 5)!
  return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step, step]
}
const short = (s: Stat, x: number) => { const d = s.format.startsWith('usd') ? '$' : '', a = Math.abs(x); return s.format.startsWith('pct') ? `${x}%` : a >= 1e6 ? `${d}${x / 1e6}M` : a >= 1000 ? `${d}${x / 1000}K` : `${d}${Math.round(x * 100) / 100}` }
const long = (s: Stat, x: number) => (s.format.startsWith('pct') ? `${x}%` : s.format.startsWith('dec') ? String(Math.round(x * 100) / 100) : write(s.format === 'usd2' ? { ...s, format: 'usd' } : s, x))

export default function Compare() {
  const { city: own } = usePlace(), narrow = useNarrow()
  const [key, setKey] = useState('tax'), [picked, setPicked] = useState<City | null>(null)
  const [home, setHome] = useState(300000), [dragging, setDragging] = useState(false), [typed, setTyped] = useState<Record<string, string>>({})
  const last = useRef({ ...FIRST })
  useAddress((h) => { if (stat(h)) { setKey(h); last.current[stat(h)!.group] = h } })
  const pick = (k: string) => { setKey(k); last.current[stat(k)!.group] = k; setAddress(k) }

  const was = useRef<City | null>(null)
  useEffect(() => { if (own && was.current && was.current !== own) setPicked(own); was.current = own }, [own])

  const s = stat(key)!, near = STATS.filter((x) => x.group === s.group)
  const at = picked ?? (narrow ? null : own ?? 'San Antonio')
  const number = parseFloat((typed[key] ?? '').replace(/[^0-9.]/g, '')), mine = s.mine && number > 0 ? number : null
  const [lo, hi, step] = scaleOf(s, mine), pos = (x: number) => ((x - lo) / (hi - lo)) * 100
  const ticks = Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => lo + i * step)

  // On a phone the details open under the row, so keep that row where the finger is.
  const open = (c: City, row: HTMLElement | null) => {
    const top = row?.getBoundingClientRect().top ?? 0
    setPicked(narrow && c === at ? null : c)
    if (narrow && row) requestAnimationFrame(() => window.scrollBy(0, row.getBoundingClientRect().top - top))
  }
  const details = (c: City) => {
    const e = s.cities[c]
    return (
      <div className="city-box" style={{ '--c': COLOR[c] } as React.CSSProperties}>
        <div className="city-box-top"><h2>{c}</h2><CityShape city={c} lines /></div>
        <div className="city-box-in" aria-live="polite">
          <p className="big-number">{show(s, c, home)}</p>
          <p>{key === 'tax' ? `A year, on a home taxed at ${money(home)}.` : s.name}{e.note && <><br />{e.note}</>}</p>
          <From entry={e} />
          <VotesBehind stat={s} city={c} />
          <h3>{s.group === 'People' ? 'Who lives here' : s.group === 'Bills' ? 'Other bills here' : 'More about city hall'}</h3>
          <ul className="lines">{near.filter((x) => x !== s).map((x) => <li key={x.key}><button type="button" onClick={() => pick(x.key)}><span>{x.name}</span><b>{show(x, c, home)}</b></button></li>)}</ul>
          <p className="more-links"><Link href={twoPath(c, c === 'San Antonio' ? 'Austin' : 'San Antonio')}>Put {c} next to another city</Link><Link href={cityPath(c)}>{c}’s own page</Link></p>
        </div>
      </div>
    )
  }

  return (
    <Layout title="Compare cities" path="/compare" className="xc" description={`Rent, property tax, water bills, police money, mayor’s pay and ${STATS.length - 5} more numbers for ${ROWS.length} Texas cities, side by side, with where each one came from.`}>
      <div className="xc-top">
        <CompareTabs at="all" />
        <h1><span>Show me</span> <BigPick label="Pick what to see" shown={s.ask} value={key} onPick={pick}>{KINDS.map((k) => <optgroup key={k} label={k}>{STATS.filter((x) => x.group === k).map((x) => <option key={x.key} value={x.key}>{x.ask}</option>)}</optgroup>)}</BigPick></h1>
        <Kinds now={s.group} onPick={(k) => pick(last.current[k])} />
        <div className="picks" role="group" aria-label="Pick what to see">{near.map((x) => <button key={x.key} type="button" aria-pressed={x === s} onClick={() => pick(x.key)}>{x.name}</button>)}</div>
        <p className="xc-about">{s.about}</p>
        {key === 'tax' && <HomeValue home={home} onHome={setHome} onDrag={setDragging}><small>It’s on your appraisal notice, after exemptions.</small></HomeValue>}
        {s.mine && <div className="yours"><label htmlFor="yours">{s.mine}{key !== 'age' && ', $'}</label><input id="yours" inputMode="decimal" autoComplete="off" value={typed[key] ?? ''} onChange={(e) => setTyped({ ...typed, [key]: e.target.value })} /><small>Type it in to see it against every city. It isn’t saved or sent anywhere.</small></div>}
      </div>
      <div className="xc-in">
        <section aria-labelledby="every">
          <h2 id="every" className="sr">{s.name} in all {ROWS.length} cities</h2>
          <p className="xc-hint">{mine !== null ? <><i />{s.mine}: {write(s, mine)}</> : key === 'tax' ? 'Drag the home value and watch the cities spread out.' : 'Pick a city to see more.'}</p>
          <div className="axis" aria-hidden="true"><div>{ticks.map((x, i) => <span key={x} className={ticks.length > 4 && i % 2 ? 'wide' : undefined} style={{ left: `${pos(x)}%` }}><span className="wide">{long(s, x)}</span><span className="xc-slim">{short(s, x)}</span></span>)}</div></div>
          <ul className={dragging ? 'city-rows drag' : 'city-rows'}>
            {ROWS.map((c) => {
              const v = value(s, c, home), x = v === null ? 0 : pos(v), z = v !== null && mine !== null ? v - mine : null
              return (
                <li key={c} className={c === at ? 'xc-on' : undefined} style={{ '--c': COLOR[c] } as React.CSSProperties}>
                  <button type="button" className="city-row" aria-expanded={c === at} onClick={(e) => open(c, e.currentTarget.parentElement)}>
                    <span className="nm">{c}</span>
                    <span className="xc-track">
                      {ticks.map((t) => <i key={t} className="tick" style={{ left: `${pos(t)}%` }} />)}
                      {mine !== null && <i className="mine-line" style={{ left: `${Math.min(100, pos(mine))}%` }} />}
                      {v === null ? <span className="xc-none"><span>{show(s, c, home)}</span></span> : <>
                        <span className="spot" style={{ left: `${x}%` }}><CityShape city={c} /></span>
                        <span className={`amount${x > 76 ? ' left' : ''}${x > 52 ? ' left-slim' : ''}`} style={{ left: `${x}%` }}><b>{show(s, c, home)}</b>{z !== null && <small>{Math.abs(z) < (key === 'age' ? 0.05 : 0.5) ? 'same as yours' : `${gap(s, z)} ${key === 'age' ? (z > 0 ? 'older' : 'younger') : z > 0 ? 'more' : 'less'}`}</small>}</span>
                      </>}
                    </span>
                  </button>
                  {narrow && c === at && details(c)}
                </li>
              )
            })}
          </ul>
          <p className="note">Cities are in alphabetical order. Numbers come from city, county and Census records. If there’s no record, it says so.</p>
        </section>
        {!narrow && at && <aside aria-label="One city">{details(at)}</aside>}
      </div>
    </Layout>
  )
}
