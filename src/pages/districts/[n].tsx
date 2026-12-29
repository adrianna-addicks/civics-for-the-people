import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { CityName } from '../../components/CityName'
import { CopyLink } from '../../components/CopyLink'
import { Layout } from '../../components/Layout'
import { MemberPicker } from '../../components/MemberPicker'
import { MemberVote } from '../../components/MemberVote'
import { Takeaways } from '../../components/Takeaways'
import { byCity, CITIES, councilPath, districtCount, cityClass, districtName, districtNumber, firstDistrict, districtPath, fullName, meetings, membersOf, seatVote, slug, type City } from '../../lib/council'
import { MAPS } from '../../lib/districts'
import { LOOKUP, LOOKUP_SAYS } from '../../lib/links'

export default function District({ city, n }: { city: City; n: number }) {
  const member = membersOf(city).find((m) => districtNumber(m) === n)!
  const votes = byCity(city), name = districtName(city, n)
  const { box, districts } = MAPS[city]
  return (
    <Layout title={`${city} District ${name}`} path={districtPath(city, n)} description={`How ${city}’s District ${name} seat voted on items with at least one yes and one no, and who holds it.`}>
      <div className={`band district-head ${cityClass(city)}`}>
        <div>
          <p className="crumb"><Link className="all-members" href={councilPath(city)}>All districts</Link> <CityName city={city} /></p>
          <h1>District {name}</h1>
          <p className="intro">Represented by <Link href={`/members/${slug(member.id)}`}>{fullName(member)}</Link>{city === 'San Antonio' && ' on the 2025–2029 council'}.</p>
          {member.status && <p><strong>{member.status}</strong></p>}
          <p>Not your district? <a href={LOOKUP[city]} target="_blank" rel="noreferrer">{LOOKUP_SAYS(city)}</a></p>
          <CopyLink path={districtPath(city, n)} label={`Copy a link to District ${name}`} />
        </div>
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label={`District ${name} on the ${city} map`}>
          {districts.map((d, i) => <path key={i} className={i + firstDistrict(city) === n ? 'here' : undefined} d={d.shape} />)}
        </svg>
      </div>

      <MemberPicker city={city} on={member.id} />

      <section aria-label="What to know"><Takeaways id={member.id} level="h2" /></section>

      <section aria-labelledby="seat">
        <h2 id="seat">How this seat voted</h2>
        <p className="lede">{votes.length} votes with at least one yes and one no, from {meetings(votes)} meetings. They were picked for that reason, so they are not the seat’s full record.</p>
        <ul className="entries">
          {votes.map((v) => <MemberVote key={v.id} vote={v} id={member.id} seat={seatVote(v, member.id)} />)}
        </ul>
      </section>

      <section aria-labelledby="missing">
        <h2 id="missing">Not on this page yet</h2>
        <ul className="plain gaps">
          <li><strong>City spending in District {name}.</strong> No district budget has been checked, so no figure is shown. Citywide spending is not the same as district spending.</li>
          <li><strong>Attendance at all meetings.</strong> Only the votes above are on file.</li>
          <li><strong>Who held the seat before this member.</strong></li>
          <li><strong>Projects and upcoming votes in the district.</strong></li>
        </ul>
      </section>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: CITIES.flatMap((c) => Array.from({ length: districtCount(c) }, (_, i) => ({ params: { n: districtPath(c, i + firstDistrict(c)).split('/')[2] } }))), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => {
  const at = String(params!.n), city = CITIES.find((c) => at.startsWith(`${slug(c)}-`)) ?? 'San Antonio'
  const last = at.split('-').pop()!
  return { props: { city, n: /\d/.test(last) ? Number(last) : last.charCodeAt(0) - 96 } }
}
