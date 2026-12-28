import Link from 'next/link'
import { called, cityClass, membersOf, slug, type City } from '../lib/council'

/** Every member of one council, so nobody gets stuck on one person's page. */
export function MemberPicker({ city, on }: { city: City; on: string }) {
  return (
    <nav className={`picker ${cityClass(city)}`} aria-label={`${city} council members`}>
      <p>Pick someone else</p>
      <div className="faces">{membersOf(city).map((m) => <Link key={m.id} href={`/members/${slug(m.id)}`} aria-current={m.id === on ? 'page' : undefined}><small>{m.seat === 'Mayor' ? 'Citywide' : m.seat}</small>{called(m.id)}</Link>)}</div>
    </nav>
  )
}
