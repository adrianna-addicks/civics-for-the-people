import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { PhoneDistricts } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { CITIES, cityClass, councilPath, isAtLarge, districtName, districtNumber, firstDistrict, districtPath, fullName, membersOf, slug, type City } from '../../lib/council'
import { CityTop } from '../../components/CityTop'
import { MAPS } from '../../lib/districts'
import { usePlace } from '../../lib/place'
import { LOOKUP, LOOKUP_SAYS } from '../../lib/links'

const cityAt = () => CITIES.find((c) => window.location.hash === `#${slug(c)}`)

export default function Districts() {
  const router = useRouter()
  const [city, setCity] = useState<City>('San Antonio')
  useEffect(() => {
    // #full and other addresses name no city, so keep the one already chosen.
    const read = () => { const c = cityAt(); if (c) setCity(c) }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const { city: home, setCity: remember } = usePlace()
  useEffect(() => { if (home && !cityAt()) setCity(home) }, [home])
  const choose = (c: City) => { setCity(c); remember(c); window.history.replaceState(window.history.state, '', councilPath(c)) }
  const members = membersOf(city), { box, districts } = MAPS[city]
  return (
    <Layout title="Find your district" path="/districts" description="Council districts in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Corpus Christi, Laredo, McAllen, Brownsville, Midland, Odessa and Lubbock: who holds each seat and how it voted." phone={<PhoneDistricts />}>
      <CityTop city={city} title={`${city} council members`} onPick={choose} art={(
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label={`Map of ${city}’s council districts. The list beside it has the same links.`}>
          {districts.map((d, i) => <path key={i} d={d.shape} onClick={() => router.push(districtPath(city, i + firstDistrict(city)))}><title>{`District ${districtName(city, i + firstDistrict(city))}`}</title></path>)}
          {districts.map((d, i) => <text key={i} x={d.x} y={d.y + 4}>{districtName(city, i + firstDistrict(city))}</text>)}
        </svg>
      )}>
        <p className="intro">Pick your district on the map, or pick a name below. Not sure? <a href={LOOKUP[city]} target="_blank" rel="noreferrer">{LOOKUP_SAYS(city)}</a>, then come back.</p>
      </CityTop>
        <ul className={`seats in-columns ${cityClass(city)}`}>
          {members.map((m) => {
            const n = districtNumber(m)
            return <li key={m.id}><Link href={n ? districtPath(city, n) : `/members/${slug(m.id)}`}><span className="n">{n ? districtName(city, n) : (isAtLarge(m) ? 'All' : 'Mayor')}</span><span>{m.seat === 'Mayor' ? m.name : fullName(m)}{isAtLarge(m) && <small> At-large</small>}</span></Link></li>
          })}
        </ul>
      {city === 'Lubbock' && <p>Lubbock has small pockets of land inside it that aren’t part of the city. They’re filled in on this map.</p>}
      {city === 'Corpus Christi' && <p>District 4 looks big because it covers much of Corpus Christi Bay and part of the Gulf.</p>}
      <p>{city === 'El Paso' ? 'The mayor is elected by the whole city and votes only to break a tie.' : members.some(isAtLarge) ? 'The mayor and at-large members are elected by the whole city. Each has one vote, the same as each district.' : 'The mayor is elected by the whole city and has one vote, the same as each district.'}{city === 'Fort Worth' && ' In Fort Worth, number 1 is the mayor’s seat, so districts start at 2.'}</p>
    </Layout>
  )
}
