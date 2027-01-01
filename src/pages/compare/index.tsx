import Link from 'next/link'
import { useRef, useState } from 'react'
import { From, HomeValue, Kinds, VotesBehind } from '../../components/BigPick'
import { CityShape } from '../../components/CityShape'
import { CityTop } from '../../components/CityTop'
import { Layout } from '../../components/Layout'
import { slug, type City } from '../../lib/council'
import { usePlace } from '../../lib/place'
import { PowerChoice } from '../../components/PowerChoice'
import { POWER, powerTag } from '../../lib/power-company'
import { COLOR, gap, KINDS, money, ROWS, setAddress, show, stat, STATS, twoPath, useAddress, useNarrow, value, write, type Kind, type Stat } from '../../lib/stats'

const FIRST: Record<Kind, string> = { Bills: 'rent', Homes: 'homevalue', 'Income and jobs': 'income', 'Getting around': 'commute', 'City hall': 'budget', People: 'people' }

/** Round ends and steps for the line across the top. The property tax line stays put, so dragging the home value moves the cities. */
function scaleOf(s: Stat, mine: number | null): [number, number, number] {
  if (s.key === 'tax') return [0, 4000, 1000]
  const v = ROWS.map((c) => s.cities[c].value).filter((x): x is number => x !== null)
  let lo = Math.min(...v), hi = Math.max(...v)
  if (mine !== null) { hi = Math.max(hi, Math.min(mine, hi * 1.6)); lo = Math.min(lo, mine) }
  lo = s.key === 'age' ? Math.min(30, lo) : s.format === 'year' ? 1975 : Math.min(0, lo)
  const p = 10 ** Math.floor(Math.log10((hi - lo) / 4)), step = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => (hi - lo) / x <= 5)!
  return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step, step]
}
const short = (s: Stat, x: number) => { if (s.format === 'year') return String(x); const d = s.format.startsWith('usd') ? '$' : '', a = Math.abs(x); return s.format.startsWith('pct') ? `${x}%` : a >= 1e6 ? `${d}${x / 1e6}M` : a >= 1000 ? `${d}${x / 1000}K` : `${d}${Math.round(x * 100) / 100}` }
const long = (s: Stat, x: number) => (s.format.startsWith('pct') ? `${x}%` : s.format.startsWith('dec') || s.format === 'min' ? String(Math.round(x * 100) / 100) : write(s.format === 'usd2' ? { ...s, format: 'usd' } : s, x))

/** One city's numbers in the top part, then the picked number for every city in a graph. */
export default function Numbers() {
  const { city: own, setCity } = usePlace(), narrow = useNarrow(), city = own ?? 'San Antonio'
  const [key, setKey] = useState('rent'), graph = useRef<HTMLElement>(null)
  const [home, setHome] = useState(300000), [dragging, setDragging] = useState(false), [typed, setTyped] = useState<Record<string, string>>({})
  const last = useRef({ ...FIRST })
  // The address is a number and, once one is picked, a city: #rent or #rent+odessa.
  useAddress((h) => {
    const parts = h.split('+'), k = parts.find((x) => stat(x)), c = ROWS.find((x) => parts.includes(slug(x)))
    if (k) { setKey(k); last.current[stat(k)!.group] = k }
    if (c) setCity(c)
  })
  const pick = (k: string, down?: boolean) => {
    setKey(k); last.current[stat(k)!.group] = k; setAddress(`${k}+${slug(city)}`)
    if (down && narrow) requestAnimationFrame(() => graph.current?.scrollIntoView({ behavior: 'smooth' }))
  }
  const choose = (c: City) => { setCity(c); setAddress(`${key}+${slug(c)}`) }

  const s = stat(key)!, near = STATS.filter((x) => x.group === s.group)
  const number = parseFloat((typed[key] ?? '').replace(/[^0-9.]/g, '')), mine = s.mine && number > 0 ? number : null
  const [lo, hi, step] = scaleOf(s, mine), pos = (x: number) => ((x - lo) / (hi - lo)) * 100
  const ticks = Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => lo + i * step)

  // The notes open under the picked city, so keep that row where the finger is.
  const open = (c: City, row: HTMLElement) => {
    const top = row.getBoundingClientRect().top
    choose(c); requestAnimationFrame(() => window.scrollBy(0, row.getBoundingClientRect().top - top))
  }

  return (
    <Layout title="City numbers" path="/compare" className="xc" description={`Rent, home values, property tax, salaries, unemployment, city debt, mayor’s pay, age, income and ${STATS.length - 9} more numbers for ${ROWS.length} Texas cities, with where each one came from.`}>
      <CityTop city={city} title={`${city} in numbers`} onPick={choose}>
        <Kinds now={s.group} onPick={(k) => pick(last.current[k])} />
        <div className={near.length % 5 && near.length !== 6 ? 'facts by-four' : near.length === 6 ? 'facts by-three' : 'facts by-five'} role="group" aria-label={`${s.group} in ${city}`}>{near.map((x) => <button key={x.key} type="button" aria-pressed={x === s} onClick={() => pick(x.key, true)}><b className={value(x, city, home) === null ? 'no-number' : undefined}>{show(x, city, home)}</b><span>{x.name}{x.key === 'electric' && <small className="power-tag">{powerTag(city)}</small>}</span></button>)}</div>
      </CityTop>
      <section aria-labelledby="every" className="every-city" ref={graph}>
        <h2 id="every">{s.key === 'tax' ? 'City property tax' : s.name} in all {ROWS.length} cities</h2>
        <p className="xc-about">{s.about}</p>
        {key === 'electric' && <PowerChoice city={city} onPick={choose} />}
        {key === 'tax' && <HomeValue home={home} onHome={setHome} onDrag={setDragging}><small>It’s on your appraisal notice, after exemptions.</small></HomeValue>}
        {s.mine && <div className="yours"><label htmlFor="yours">{s.mine}{s.format.startsWith('usd') && ', $'}</label><input id="yours" inputMode="decimal" autoComplete="off" value={typed[key] ?? ''} onChange={(e) => setTyped({ ...typed, [key]: e.target.value })} /><small>Type it in to see it against every city. It isn’t saved or sent anywhere.</small></div>}
        <p className="xc-hint">{mine !== null ? <><i />{s.mine}: {write(s, mine)}</> : key === 'tax' ? 'Drag the home value and watch the cities spread out.' : 'Pick any city to switch to it.'}</p>
        <div className="axis" aria-hidden="true"><div>{ticks.map((x, i) => <span key={x} className={ticks.length > 4 && i % 2 ? 'wide' : undefined} style={{ left: `${pos(x)}%` }}><span className="wide">{long(s, x)}</span><span className="xc-slim">{short(s, x)}</span></span>)}</div></div>
        <ul className={dragging ? 'city-rows drag' : 'city-rows'}>
          {ROWS.map((c) => {
            const v = value(s, c, home), x = v === null ? 0 : pos(v), z = v !== null && mine !== null ? v - mine : null, e = s.cities[c], on = c === city
            return (
              <li key={c} className={on ? 'xc-on' : undefined} style={{ '--c': COLOR[c] } as React.CSSProperties}>
                <button type="button" className="city-row" aria-pressed={on} onClick={(b) => open(c, b.currentTarget.parentElement!)}>
                  <span className="nm"><span>{c}{key === 'electric' && <small>{POWER[c].pick ? 'You pick' : 'No choice'}</small>}</span></span>
                  <span className="xc-track">
                    {ticks.map((t) => <i key={t} className="tick" style={{ left: `${pos(t)}%` }} />)}
                    {mine !== null && <i className="mine-line" style={{ left: `${Math.min(100, pos(mine))}%` }} />}
                    {v === null ? <span className="xc-none"><span>{show(s, c, home)}</span></span> : <>
                      <span className="spot" style={{ left: `${x}%` }}><CityShape city={c} /></span>
                      <span className={`amount${x > 76 ? ' left' : ''}${x > 52 ? ' left-slim' : ''}`} style={{ left: `${x}%` }}><b>{show(s, c, home)}</b>{z !== null && <small>{Math.abs(z) < (key === 'age' ? 0.05 : 0.5) ? 'same as yours' : `${gap(s, z)} ${key === 'age' ? (z > 0 ? 'older' : 'younger') : z > 0 ? 'more' : 'less'}`}</small>}</span>
                    </>}
                  </span>
                </button>
                {on && <div className="row-more" aria-live="polite">
                  <div><p>{key === 'tax' && `A year, on a home taxed at ${money(home)}. `}{e.note}</p><From entry={e} /></div>
                  <VotesBehind stat={s} city={c} />
                </div>}
              </li>
            )
          })}
        </ul>
        <p className="note">Cities are in alphabetical order. Numbers come from city, county and Census records. If there’s no record, it says so.</p>
        <p className="more-links"><Link href={twoPath(city, city === 'San Antonio' ? 'Austin' : 'San Antonio')}>Put {city} side by side with another city</Link></p>
      </section>
    </Layout>
  )
}
