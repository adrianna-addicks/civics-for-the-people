import { useEffect, useState } from 'react'
import { BigPick, CompareTabs, From, HomeValue, Kinds, VotesBehind } from '../../components/BigPick'
import { CityShape } from '../../components/CityShape'
import { Layout } from '../../components/Layout'
import { slug, type City } from '../../lib/council'
import { usePlace } from '../../lib/place'
import { powerGap } from '../../lib/power-company'
import { between, COLOR, ROWS, setAddress, show, STATS, twoPath, useAddress, value, type Kind, type Stat } from '../../lib/stats'

export default function Two() {
  const [[a, b], setPair] = useState<[City, City]>(['San Antonio', 'Austin'])
  const [kind, setKind] = useState<Kind>('Bills'), [open, setOpen] = useState<string | null>(null), [home, setHome] = useState(300000)
  useAddress((h) => { const [x, y] = h.split('+').map((s) => ROWS.find((c) => slug(c) === s)); if (x && y && x !== y) setPair([x, y]) })
  // Without an address, the reader's own city goes first.
  const { city: own } = usePlace()
  useEffect(() => { if (own && !window.location.hash) setPair([own, own === 'San Antonio' ? 'Austin' : 'San Antonio']) }, [own])
  /** Picking the city that is already on the other side swaps the two. */
  const pick = (side: 0 | 1, c: City) => { const next: [City, City] = side ? [c === a ? b : a, c] : [c, c === b ? a : b]; setPair(next); setAddress(twoPath(...next).split('#')[1]) }
  /** Bars use one scale per line: the biggest number among all the cities. */
  const width = (s: Stat, c: City) => { if (s.format === 'year') return 0; const v = value(s, c, home) ?? 0, top = Math.max(...ROWS.map((r) => value(s, r, s.key === 'tax' ? 500000 : home) ?? 0)); return v > 0 ? Math.max(1, (v / top) * 100) : 0 }
  const options = ROWS.map((c) => <option key={c}>{c}</option>)

  const side = (s: Stat, c: City, k: string) => { const w = width(s, c); return <span className={`side ${k}`}><b>{show(s, c, home)}</b><span className="xc-bar">{w > 0 && <i style={{ width: `${w}%` }} />}</span></span> }
  return (
    <Layout title="Two cities side by side" path="/compare/two" className="xc" description="Pick any two Texas cities and see their rent, taxes, bills, police money, council pay and more on one page.">
      <div className="pair-colors" style={{ '--a': COLOR[a], '--b': COLOR[b] } as React.CSSProperties}>
        <div className="xc-top two-top">
          <CompareTabs at="two" />
          <h1 className="sr">{a} next to {b}</h1>
          <div className="two-names">
            <div><BigPick label="First city" shown={a} value={a} onPick={(c) => pick(0, c as City)}>{options}</BigPick><CityShape city={a} lines /></div>
            <span className="next-to" aria-hidden="true">next to</span>
            <div><CityShape city={b} lines /><BigPick label="Second city" shown={b} value={b} onPick={(c) => pick(1, c as City)}>{options}</BigPick></div>
          </div>
        </div>
        <Kinds now={kind} onPick={(k) => { setKind(k); setOpen(null) }} />
        {kind === 'Bills' && <HomeValue home={home} onHome={setHome} />}
        <ul className="two-lines">
          {STATS.filter((s) => s.group === kind).map((s) => {
            const on = open === s.key, mid = between(s, a, b, home)
            return (
              <li key={s.key}>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : s.key)}>
                  {side(s, a, 'l')}<span className="mid">{s.key === 'tax' ? 'City property tax a year' : s.name}{mid && <small>{mid}</small>}{s.key === 'electric' && powerGap(a, b) && <small className="power-tag">{powerGap(a, b)}</small>}</span>{side(s, b, 'r')}
                </button>
                {on && <div className="two-notes"><p>{s.about}</p>{[a, b].map((c) => <div key={c} style={{ borderColor: COLOR[c] }}><h3>{c}</h3><p>{s.cities[c].note || 'No extra note.'}</p><From entry={s.cities[c]} /><VotesBehind stat={s} city={c} name /></div>)}</div>}
              </li>
            )
          })}
        </ul>
        <p className="note">Pick any line to see what was counted and where it came from. If two cities didn’t count the same thing, it says so and gives no difference.</p>
      </div>
    </Layout>
  )
}
