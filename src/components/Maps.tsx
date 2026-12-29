import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { byCity, called, cityClass, districtName, districtNumber, firstDistrict, districtPath, fullName, membersOf, slug, type City } from '../lib/council'
import { MAPS } from '../lib/districts'
import { CityName } from './CityName'
import { links, Ring } from './Threads'

const AT_LEAST = 80

/** Both maps for one city: where you live, and who votes alike. */
export function Maps({ city }: { city: City }) {
  const router = useRouter()
  const members = membersOf(city), votes = byCity(city), { box, districts } = MAPS[city]
  const [near, setNear] = useState<number | null>(null)
  const [who, setWho] = useState<string | null>(null)
  const member = near && members.find((m) => districtNumber(m) === near)
  const joined = links(members, votes, AT_LEAST).filter((p) => p.a === who || p.b === who).map((p) => called(p.a === who ? p.b : p.a))
  return (
    <>
    <div className={`maps ${cityClass(city)}`}>
      <div className="panel">
        <h3><CityName city={city} /> Where you live</h3>
        <p className="panel-say">{member ? `District ${districtName(city, near)}: ${fullName(member)}` : 'Tap your district to see how it voted.'}</p>
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="group" aria-label={`${city}’s council districts`}>
          {districts.map((d, i) => {
            const n = i + firstDistrict(city), go = () => router.push(districtPath(city, n))
            return (
              <g key={n} role="link" tabIndex={0} aria-label={`District ${districtName(city, n)}, ${fullName(members.find((m) => districtNumber(m) === n)!)}`}
                onClick={go} onKeyDown={(e) => { if (e.key === 'Enter') go() }}
                onMouseEnter={() => setNear(n)} onMouseLeave={() => setNear(null)} onFocus={() => setNear(n)} onBlur={() => setNear(null)}>
                <path d={d.shape} />
              </g>
            )
          })}
          {districts.map((d, i) => <text key={i} x={d.x} y={d.y + 5} aria-hidden="true">{districtName(city, i + firstDistrict(city))}</text>)}
        </svg>
        <p><Link href={`/votes#${slug(city)}-map`}>See the map for every vote</Link></p>
      </div>
      <div className="panel">
        <h3><CityName city={city} /> Who votes alike</h3>
        <p className="panel-say" aria-live="polite">
          {who
            ? joined.length ? <>{called(who)} votes the same way as {joined.join(', ').replace(/, ([^,]+)$/, ' and $1')} at least {AT_LEAST}% of the time. <Link href={`/members/${slug(who)}`}>See the record</Link></> : <>No one here matches {called(who)} {AT_LEAST}% of the time. <Link href={`/members/${slug(who)}`}>See the record</Link></>
            : `A line means the same vote at least ${AT_LEAST}% of the time. Tap a name.`}
        </p>
        <Ring members={members} votes={votes} threshold={AT_LEAST} selected={who} onSelect={setWho} />
        <p className="note">This is a count of who said yes, who said no and who sat it out on {votes.length} votes. Names sit in district order. Voting alike does not show that members worked together.</p>
        <p><Link href={who ? `/together#${slug(who)}` : '/together'}>Compare any two members</Link></p>
      </div>
    </div>
    </>
  )
}
