import Link from 'next/link'
import { useState } from 'react'
import { byCity, CITIES, cityClass, districtNumber, fullName, membersOf, type City } from '../lib/council'
import { Card } from './Card'

/** One card per council seat, for either city, plus one for the reader. */
export function Deck() {
  const [city, setCity] = useState<City>('San Antonio')
  const members = [...membersOf(city)].sort((x, y) => districtNumber(x) - districtNumber(y))
  return (
    <>
      <p className="lede">{city} is divided into 10 districts. Each district elects its own council member, and the whole city elects {fullName(members[0])}. That makes 11 people, with one vote each.</p>
      <p className="lede">Each card shows how that person voted the {byCity(city).length} times members disagreed. “Other” means they did not vote yes or no. Tap a card to see each vote.</p>
      <div className="switch" role="group" aria-label="City">
        {CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === city} onClick={() => setCity(c)}>{c}</button>)}
      </div>
      <ul className="deck">
        {members.map((m) => <li key={m.id}><Card member={m} /></li>)}
        <li><Link href={city === 'Austin' ? '/quiz#austin' : '/quiz'} className="card you"><span className="card-top"><b>?</b><span>Your seat</span></span><span className="you-ask">How would you vote?</span><span className="card-name">You</span><span className="card-stats"><span>Take the quiz</span></span></Link></li>
      </ul>
    </>
  )
}
