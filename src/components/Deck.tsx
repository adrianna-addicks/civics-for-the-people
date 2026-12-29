import Link from 'next/link'
import { tiesOnly, byCity, districtCount, fullName, isAtLarge, membersOf, slug, type City } from '../lib/council'
import { Card } from './Card'

const names = (n: string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`)

/** One card per council seat, for one city, plus one for the reader. */
export function Deck({ city }: { city: City }) {
  const members = membersOf(city), mayor = members[0], large = members.filter(isAtLarge)
  return (
    <>
      <p className="lede">{city} is divided into {districtCount(city)} districts. Each district elects its own council member, and the whole city elects {names([mayor, ...large].map(fullName))}. That makes {members.length} people{tiesOnly(mayor) ? `. The ${districtCount(city)} members vote, and the mayor breaks ties.` : ', with one vote each.'}</p>
      <p className="lede">Each card shows how that person voted on the {byCity(city).length} {city} votes here. “Other” is everything else: they abstained, were recused, weren’t there, weren’t on council yet, or the record doesn’t say.{city === 'El Paso' && ' For the mayor, it’s mostly votes with no tie to break.'} Tap a card to see each vote.</p>
      <ul className="deck">
        {members.map((m) => <li key={m.id}><Card member={m} /></li>)}
        <li><Link href={`/quiz#${slug(city)}`} className="card you"><span className="card-top"><b>?</b><span>Your seat</span></span><span className="you-ask">How would you vote?</span><span className="card-name">You</span><span className="card-stats"><span>Take the quiz</span></span></Link></li>
      </ul>
    </>
  )
}
