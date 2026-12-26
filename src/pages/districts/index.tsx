import Link from 'next/link'
import { useRouter } from 'next/router'
import { Layout } from '../../components/Layout'
import { districtNumber, fullName, membersOf, slug } from '../../lib/council'
import { MAPS } from '../../lib/districts'
import { LOOKUP as LOOKUPS } from '../../lib/links'

const members = membersOf('San Antonio')
const LOOKUP = LOOKUPS['San Antonio']

export default function Districts() {
  const router = useRouter()
  const { box, districts } = MAPS['San Antonio']
  return (
    <Layout title="Find your district" path="/districts" description="San Antonio’s ten council districts: who holds each seat and how it voted.">
      <h1>Find your district</h1>
      <p className="intro">Tap the map or pick a number. Not sure? <a href={LOOKUP} target="_blank" rel="noreferrer">Look up your address on the city’s site</a>, then come back.</p>
      <div className="pick">
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label="Map of San Antonio’s ten council districts. The list beside it has the same links.">
          {districts.map((d, i) => <path key={i} d={d.shape} onClick={() => router.push(`/districts/${i + 1}`)}><title>{`District ${i + 1}`}</title></path>)}
          {districts.map((d, i) => <text key={i} x={d.x} y={d.y + 4}>{i + 1}</text>)}
        </svg>
        <ul className="seats">
          {members.map((m) => {
            const n = districtNumber(m)
            return <li key={m.id}><Link href={n ? `/districts/${n}` : `/members/${slug(m.id)}`}><span className="n">{n || 'Mayor'}</span><span>{fullName(m)}</span></Link></li>
          })}
        </ul>
      </div>
      <p>The mayor is elected by the whole city and has one vote, the same as each district.</p>
      <p>Looking for Austin? <Link href="/votes#austin">See Austin’s map and members</Link></p>
    </Layout>
  )
}
