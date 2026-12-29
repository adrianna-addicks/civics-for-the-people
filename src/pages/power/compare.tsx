import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CityName } from '../../components/CityName'
import { Layout } from '../../components/Layout'
import { Sources } from '../../components/Sources'
import { cityClass, type City } from '../../lib/council'
import { useHash } from '../../lib/hash'
import { powerPath } from '../../lib/links'
import { DIFFER, DIFFER_SOURCES, VALLEY, VALLEY_SOURCES, WEST, WEST_SOURCES } from '../../lib/power'

const PAIRS: { id: string; cities: [City, City]; lede: string; table: typeof DIFFER; sources: typeof DIFFER_SOURCES }[] = [
  { id: 'san-antonio-austin', cities: ['San Antonio', 'Austin'], lede: 'Both have 11 votes and a city manager. These are the rules that differ.', table: DIFFER, sources: DIFFER_SOURCES },
  { id: 'mcallen-brownsville', cities: ['McAllen', 'Brownsville'], lede: 'Both have seven commissioners, counting the mayor. Both hire a city manager to run the city.', table: VALLEY, sources: VALLEY_SOURCES },
  { id: 'midland-odessa', cities: ['Midland', 'Odessa'], lede: 'Both have seven people on council, with one vote each. Council hires a city manager to run the city.', table: WEST, sources: WEST_SOURCES },
]

export default function ComparePower() {
  const hash = useHash(), [id, setId] = useState(PAIRS[0].id)
  useEffect(() => { if (PAIRS.some((p) => p.id === hash)) setId(hash) }, [hash])
  const on = PAIRS.find((p) => p.id === id)!
  return (
    <Layout title="Two cities’ rules side by side" path="/power/compare" description="City charter rules side by side: San Antonio and Austin, McAllen and Brownsville, Midland and Odessa.">
      <p className="crumb"><Link href="/power">All cities</Link></p>
      <h1>Two cities side by side</h1>
      <div className="parts pairs-of" role="group" aria-label="Cities">{PAIRS.map((p) => <button key={p.id} aria-pressed={p.id === id} onClick={() => { setId(p.id); window.history.replaceState(null, '', `#${p.id}`) }}>{p.cities.join(' and ')}</button>)}</div>
      <p className="lede">{on.lede} More about {on.cities.map((c, i) => <span key={c}>{i > 0 && ' and '}<Link href={powerPath(c)}>{c}</Link></span>)}.</p>
      <table className="differ" role="table">
        <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th>{on.cities.map((c) => <th scope="col" role="columnheader" key={c} className={cityClass(c)}><CityName city={c} /></th>)}</tr></thead>
        {on.table.map((g) => (
          <tbody role="rowgroup" key={g.group}>
            <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={3}>{g.group}</th></tr>
            {g.rows.map(([q, ...cells]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th>{cells.map((x, i) => <td role="cell" key={on.cities[i]} data-city={on.cities[i]}>{x}</td>)}</tr>)}
          </tbody>
        ))}
      </table>
      <Sources items={on.sources} />
    </Layout>
  )
}
