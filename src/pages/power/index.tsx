import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { Layout } from '../../components/Layout'
import { CITIES, cityClass, slug, type City } from '../../lib/council'
import { powerPath } from '../../lib/links'
import { usePlace } from '../../lib/place'
import { MAYOR } from '../../lib/power'

const says = (c: City) => `${MAYOR[c].runs === 'City manager' ? 'A city manager runs it' : 'The mayor runs it'}${MAYOR[c].votes === 'Yes' ? '' : '. Mayor breaks ties'}`
/** Everything used to be on this one page, so old links are sent to the page that has that part now. */
const moved = (hash: string, home: City | null): string | null => {
  const c = CITIES.find((x) => hash === slug(x) || hash === `history-${slug(x)}`)
  if (c) return powerPath(c) + (hash.startsWith('history-') ? '#history' : '')
  if (/^(san-antonio|austin)-\d+$/.test(hash)) return `/power/${hash.replace(/-\d+$/, '')}#${hash}`
  if (['mayor', 'chain', 'history'].includes(hash)) return `${powerPath(hash !== 'mayor' && home !== 'Austin' ? 'San Antonio' : home ?? 'San Antonio')}#${hash}`
  return ({ differ: '/power/compare', valley: '/power/compare#mcallen-brownsville', west: '/power/compare#midland-odessa' } as Record<string, string>)[hash] ?? null
}

export default function Power() {
  const router = useRouter(), { city: home } = usePlace()
  useEffect(() => { const to = moved(window.location.hash.slice(1), home); if (to) router.replace(to) }, [home]) // eslint-disable-line react-hooks/exhaustive-deps
  const cities = home ? [home, ...CITIES.filter((c) => c !== home)] : CITIES
  const lead = 'Council makes the decisions. In most of these cities, a city manager hired by council carries them out. In Houston, the mayor does.'
  return (
    <Layout title="Who runs the city" path="/power" description="Pick a city to see who holds power: what the mayor can and can’t do, how council works, and who runs the city day to day." phone={<>
      <h1>Who runs the city</h1>
      <p className="tell">{lead}</p>
      <ul className="doors">
        {cities.map((c, i) => <li key={c} className={home && i === 0 ? 'own' : undefined}><Link href={powerPath(c)}><span>{c}<small>{says(c)}</small></span></Link></li>)}
        <li className="sky"><Link href="/power/compare"><span>Two cities side by side<small>Rules compared</small></span></Link></li>
        <li><a href="#glance"><span>All cities at a glance<small>Who votes, who can veto, who runs it</small></span></a></li>
      </ul>
    </>}>
      <h1>Who runs the city</h1>
      <p className="intro">{lead} Pick a city to see its rules.</p>
      <ul className="city-list many three">{cities.map((c) => <li key={c} className={cityClass(c)}><Link href={powerPath(c)}><b>{c}</b><span>{says(c)}</span></Link></li>)}</ul>
      <p><Link href="/power/compare">See two cities’ rules side by side</Link></p>

      <section aria-labelledby="glance">
        <h2 id="glance">All cities at a glance</h2>
        <table className="alike mayors-table">
          <thead><tr><th scope="col">City</th><th scope="col">Mayor votes?</th><th scope="col">Mayor can veto?</th><th scope="col">Who runs the city day to day?</th></tr></thead>
          <tbody>{CITIES.map((c) => <tr key={c}><th scope="row"><Link href={powerPath(c)}>{c}</Link></th><td>{MAYOR[c].votes}</td><td>{MAYOR[c].veto}</td><td>{MAYOR[c].runs}</td></tr>)}</tbody>
        </table>
        <p className="note">These come from each city’s charter, the city’s constitution. Each city’s page has the sources.</p>
      </section>
    </Layout>
  )
}
