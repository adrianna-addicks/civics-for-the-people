import Link from 'next/link'
import { useRouter } from 'next/router'
import { byCity, CITIES, cityClass, cityPath, membersOf, type City } from '../lib/council'
import { COMING, PINS, TEXAS } from '../lib/texas'

/** Texas with a pin for every city, and the same choices as buttons. */
export function PickCity() {
  const router = useRouter()
  return (
    <div className="pick-city">
      <svg className="texas" viewBox="-22 -14 442 410" role="img" aria-label="Map of Texas showing the cities on this site. The buttons beside it have the same links.">
        <path className="edge" d={TEXAS} />
        <path className="land" d={TEXAS} />
        {COMING.map((c) => <g key={c.name} className="soon"><circle cx={c.x} cy={c.y} r="4" /><text x={c.x + c.tag[0]} y={c.y + c.tag[1]} textAnchor={c.end ? 'end' : 'start'}>{c.name}</text></g>)}
        {PINS.map((c) => (
          <g key={c.city} className={`pin ${cityClass(c.city)}`} onClick={() => router.push(cityPath(c.city))}>
            <circle className="hit" cx={c.x} cy={c.y} r="15" /><circle cx={c.x} cy={c.y} r="7" />
            <text x={c.x + c.tag[0]} y={c.y + c.tag[1]} textAnchor={c.end ? 'end' : 'start'}>{c.city}</text>
          </g>
        ))}
      </svg>
      <div>
        <ul className={CITIES.length > 6 ? 'city-list many' : 'city-list'}>
          {CITIES.map((c) => <li key={c} className={cityClass(c)}><Link href={cityPath(c)}><b>{c}</b><span>{membersOf(c).length} council members, {byCity(c).length} votes</span></Link></li>)}
        </ul>
        {COMING.length > 0 && <><h2>Coming next</h2><ul className="soon-list">{COMING.map((c) => <li key={c.name}>{c.name}</li>)}</ul></>}
      </div>
    </div>
  )
}

/** One control for changing city. It stays the same size however many cities there are. */
export function CitySwitch({ city, onPick, onEvery, className = 'switch' }: { city: City | null; onPick: (c: City) => void; onEvery?: () => void; className?: string }) {
  return (
    <div className={className}>
      <label className={`city-select ${city ? cityClass(city) : 'every'}`}><span>Your city</span><select value={city ?? 'every'} onChange={(e) => (e.target.value === 'every' ? onEvery?.() : onPick(e.target.value as City))}>{CITIES.map((c) => <option key={c}>{c}</option>)}{onEvery && <option value="every">Every city</option>}</select></label>
    </div>
  )
}
