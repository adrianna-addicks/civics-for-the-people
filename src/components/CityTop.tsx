import Link from 'next/link'
import type { ReactNode } from 'react'
import { cityClass, cityPath, type City } from '../lib/council'
import { show, stat } from '../lib/stats'
import { Sticker } from './Cover'
import { CitySwitch } from './PickCity'

/** The same top on every page about one city: pick the city on the left, what the page is under it, the city's map on the right.
 *  `main` is the city's front page, with the biggest letters. `city` is null when a page shows every city at once. */
export function CityTop({ city, title, onPick, onEvery, main, art, children }: { city: City | null; title: ReactNode; onPick: (c: City) => void; onEvery?: () => void; main?: boolean; art?: ReactNode; children?: ReactNode }) {
  return (
    <div className={`band city-top${main ? '' : ' sub'}${art ? ' with-art' : ''} ${city ? cityClass(city) : ''}`}>
      <div>
        <div className="top-row"><CitySwitch city={city} onPick={onPick} onEvery={onEvery} />{!main && city && <Link href={cityPath(city)}>{city}’s front page</Link>}</div>
        <h1>{title}</h1>
        {children}
      </div>
      {art ?? (city && <Sticker city={city} />)}
    </div>
  )
}

const FACTS = ['people', 'age', 'income', 'rent', 'homevalue', 'tax', 'mayorpay', 'jobless', 'commute']
/** Nine numbers for one city. Each one opens the graph with all the cities. */
export function CityFacts({ city }: { city: City }) {
  return <ul className="facts">{FACTS.map((k) => stat(k)!).map((s) => <li key={s.key}><Link href={`/compare#${s.key}`}><b>{show(s, city, 300000)}</b><span>{s.key === 'tax' ? 'City tax a year on a $300,000 home' : s.key === 'rent' ? 'Typical rent a month' : s.key === 'income' ? 'Household income a year' : s.key === 'mayorpay' ? 'Mayor’s pay a year' : s.key === 'jobless' ? 'Unemployment, November 2026' : s.key === 'commute' ? 'Average trip to work, one way' : s.name}</span></Link></li>)}</ul>
}
