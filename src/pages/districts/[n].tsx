import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { CopyLink } from '../../components/CopyLink'
import { Layout } from '../../components/Layout'
import { byCity, describe, districtNumber, formatDate, fullName, kindOf, meetings, membersOf, result, seatVote, slug } from '../../lib/council'
import { MAPS } from '../../lib/districts'
import { LOOKUP } from '../../lib/links'

export default function District({ n }: { n: number }) {
  const member = membersOf('San Antonio').find((m) => districtNumber(m) === n)!
  const votes = byCity('San Antonio')
  const { box, districts } = MAPS['San Antonio']
  return (
    <Layout title={`District ${n}`} path={`/districts/${n}`} description={`How San Antonio’s District ${n} seat voted when the council split, and who holds it.`}>
      <p className="crumb"><Link href="/districts">Districts</Link> <span>San Antonio</span></p>
      <div className="district-head">
        <div>
          <h1>District {n}</h1>
          <p className="intro">Represented by <Link href={`/members/${slug(member.id)}`}>{fullName(member)}</Link> on the 2025–2029 council.</p>
          <p>Not your district? <a href={LOOKUP['San Antonio']} target="_blank" rel="noreferrer">Look up your address on the city’s site</a></p>
          <CopyLink path={`/districts/${n}`} label={`Copy a link to District ${n}`} />
        </div>
        <svg className="pickmap" viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label={`District ${n} on the San Antonio map`}>
          {districts.map((d, i) => <path key={i} className={i + 1 === n ? 'here' : undefined} d={d.shape} />)}
        </svg>
      </div>

      <section aria-labelledby="seat">
        <h2 id="seat">How this seat voted</h2>
        <p className="lede">{votes.length} votes that split the council, from {meetings(votes)} meetings. They were picked because they divided members, so they are not the seat’s full record.</p>
        <ul className="seatvotes">
          {votes.map((v) => {
            const p = seatVote(v, member.id), temp = v.temporary?.holds === member.id ? v.temporary : null
            const why = temp ? null : v.said.find((s) => s.who === member.id)
            return (
              <li key={v.id}>
                <p className="how-voted"><i className={`mark ${kindOf(p)}`} aria-hidden="true" /><strong>{describe(p)}</strong></p>
                <div>
                  <h3><Link href={`/decisions/${v.id}`}>{v.title}</Link></h3>
                  <p className="date">{formatDate(v.date)}. {result(v)}.{temp && ` Cast by ${temp.name}, a temporary member.`}</p>
                  {why && <p>{why.text}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="missing">
        <h2 id="missing">What this page doesn’t have yet</h2>
        <ul className="plain gaps">
          <li><strong>City spending in District {n}.</strong> No district budget has been checked, so no figure is shown. Citywide spending is not the same as district spending.</li>
          <li><strong>Attendance at all meetings.</strong> Only the votes above are on file.</li>
          <li><strong>Who held the seat before 2025.</strong></li>
          <li><strong>Projects and upcoming votes in the district.</strong></li>
        </ul>
      </section>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: Array.from({ length: 10 }, (_, i) => ({ params: { n: `${i + 1}` } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { n: Number(params!.n) } })
