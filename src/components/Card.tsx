import Link from 'next/link'
import { byCity, districtName, districtNumber, firstDistrict, fullName, isAtLarge, slug, standIn, type Official, type Position } from '../lib/council'
import { MAPS } from '../lib/districts'

/** The outline of one district, or of the whole city for a mayor, cropped to fill its frame. */
function Shape({ member }: { member: Official }) {
  const n = districtNumber(member), all = MAPS[member.city].districts
  const shapes = n ? [all[n - firstDistrict(member.city)]] : all
  const points = shapes.flatMap((s) => [...s.shape.matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)].map((p) => [Number(p[1]), Number(p[2])]))
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1])
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y, pad = Math.max(w, h) * 0.04
  return (
    <svg viewBox={`${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`} aria-hidden="true">
      {shapes.map((s, i) => <path key={i} className={n ? undefined : 'city'} d={s.shape} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

/** A trading card for a council seat. The picture is the district itself. Every card is the same color, so color never hints at a side. */
export function Card({ member, link = true }: { member: Official; link?: boolean }) {
  const votes = byCity(member.city), n = districtNumber(member)
  const count = (p: Position) => votes.filter((v) => v.votes[member.id] === p && !standIn(v, member.id)).length
  const yes = count('yes'), no = count('no'), rest = votes.length - yes - no
  const inside = (
    <>
      <span className="card-top"><b>{n ? districtName(member.city, n) : isAtLarge(member) ? 'AL' : 'M'}</b><span>{n ? `District ${districtName(member.city, n)}` : isAtLarge(member) ? 'At-large, the whole city' : 'Mayor, the whole city'}</span></span>
      <span className="card-art"><Shape member={member} /></span>
      <span className="card-name">{fullName(member)}</span>
      {link && <span className="card-stats"><span>Yes <b>{yes}</b></span><span>No <b>{no}</b></span><span>Other <b>{rest}</b></span></span>}
    </>
  )
  return link ? <Link className="card" href={`/members/${slug(member.id)}`}>{inside}</Link> : <div className="card" aria-hidden="true">{inside}</div>
}
