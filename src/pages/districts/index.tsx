import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { PhoneDistricts } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { CITIES, cityClass, districtNumber, districtPath, fullName, membersOf, slug, type City } from '../../lib/council'
import { MAPS } from '../../lib/districts'
import { usePlace } from '../../lib/place'
import { LOOKUP } from '../../lib/links'

export default function Districts() {
  const router = useRouter()
  const [city, setCity] = useState<City>('San Antonio')
  useEffect(() => {
    const read = () => setCity(window.location.hash === '#austin' ? 'Austin' : 'San Antonio')
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const { city: home, setCity: remember } = usePlace()
  useEffect(() => { if (home && !window.location.hash.includes('austin')) setCity(home) }, [home])
  const choose = (c: City) => { setCity(c); remember(c); window.history.replaceState(window.history.state, '', c === 'Austin' ? '#austin' : window.location.pathname) }
  const members = membersOf(city), { box, districts } = MAPS[city]
  return (
    <Layout title="Find your district" path="/districts" description="The ten council districts in San Antonio and Austin: who holds each seat and how it voted." phone={<PhoneDistricts />}>
      <h1>Find your district</h1>
      <p className="intro">Tap the map or pick a number. Not sure? <a href={LOOKUP[city]} target="_blank" rel="noreferrer">Look up your address on the city’s site</a>, then come back.</p>
      <div className="switch" role="group" aria-label="City">
        {CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === city} onClick={() => choose(c)}>{c}</button>)}
      </div>
      <div className={`pick ${cityClass(city)}`}>
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label={`Map of ${city}’s ten council districts. The list beside it has the same links.`}>
          {districts.map((d, i) => <path key={i} d={d.shape} onClick={() => router.push(districtPath(city, i + 1))}><title>{`District ${i + 1}`}</title></path>)}
          {districts.map((d, i) => <text key={i} x={d.x} y={d.y + 4}>{i + 1}</text>)}
        </svg>
        <ul className="seats">
          {members.map((m) => {
            const n = districtNumber(m)
            return <li key={m.id}><Link href={n ? districtPath(city, n) : `/members/${slug(m.id)}`}><span className="n">{n || 'Mayor'}</span><span>{n ? fullName(m) : m.name}</span></Link></li>
          })}
        </ul>
      </div>
      <p>The mayor is elected by the whole city and has one vote, the same as each district.</p>
    </Layout>
  )
}
