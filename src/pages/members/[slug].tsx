import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { Card } from '../../components/Card'
import { CityName } from '../../components/CityName'
import { CopyLink } from '../../components/CopyLink'
import { PhoneMember } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { MemberPicker } from '../../components/MemberPicker'
import { MemberVote } from '../../components/MemberVote'
import { Takeaways } from '../../components/Takeaways'
import { Sources } from '../../components/Sources'
import { beforeJoining, byCity, called, councilPath, standIn, data, districtName, districtNumber, districtPath, fullName, howCommon, meetings, membersOf, seatLabel, sharedVotes, slug, strength, tiesOnly, topicsOf, type Position } from '../../lib/council'

export default function Member({ id }: { id: string }) {
  const m = data.officials.find((o) => o.id === id)!
  const votes = byCity(m.city)
  const n = (p: Position) => votes.filter((v) => v.votes[id] === p && !standIn(v, id)).length
  const notSeated = votes.filter((v) => standIn(v, id)).length
  const joinedAfter = votes.filter((v) => beforeJoining(v, id)).length, open = votes.length - joinedAfter
  const took = n('yes') + n('no') + n('abstain')
  const topics = [...topicsOf(votes), ...(votes.some((v) => !v.topic) ? ['Other'] : [])]
  const pairs = membersOf(m.city).filter((o) => o.id !== id).map((o) => ({ o, ...sharedVotes(id, o.id, votes) })).filter((p) => p.shared > 0).sort((a, b) => b.same / b.shared - a.same / a.shared || b.shared - a.shared)
  const d = districtNumber(m)
  const counts: [string, number][] = [['Voted yes', n('yes')], ['Voted no', n('no')], ['Abstained', n('abstain')], ['Recused', n('recused')], ['On leave', n('on leave')], ['Absent', n('absent')], ['No tie to break', n('no tie')], ['Vote not recorded', n('unrecorded')], ['Seat held by someone else', notSeated], ['Not on council yet', n('before')]]
  return (
    <Layout title={fullName(m)} path={`/members/${slug(id)}`} description={`How ${fullName(m)} voted on ${m.city} council items with at least one yes and one no, what they said, and where to check it.`} phone={<PhoneMember id={id} />}>
      <div className="band plate">
        <div>
          <p className="crumb"><Link className="all-members" href={councilPath(m.city)}>All council members</Link> <CityName city={m.city} /> <span>{seatLabel(m)}</span></p>
          <h1>{fullName(m)}</h1>
          {tiesOnly(m) && <p className="plainly tie-note">{called(id)} votes only when council ties.</p>}
          <p className="intro">Voted or abstained on {took} of {open} {m.city} votes with at least one yes and one no{joinedAfter > 0 ? ' while in this seat' : `, from ${meetings(votes)} meetings`}.{n('unrecorded') > 0 && ` The city’s record does not say how this seat voted on ${n('unrecorded')} more.`}{d > 0 && <> <Link href={districtPath(m.city, d)}>See District {districtName(m.city, d)}</Link></>}</p>
        </div>
        <Card member={m} link={false} />
      </div>
      <MemberPicker city={m.city} on={id} />
      {m.status && <div className="status"><p>{m.status}</p>{m.statusSource && <Sources items={[m.statusSource]} />}</div>}

      <section aria-label="What to know"><Takeaways id={id} level="h2" /></section>

      <section aria-labelledby="part">
        <h2 id="part">Participation</h2>
        <dl className="counts">{counts.filter(([, c]) => c > 0).map(([label, c]) => <div key={label}><dt>{label}</dt><dd>{c}</dd></div>)}</dl>
        <p className="note">Being absent, recused or abstaining are different things, and none of them is a no. Recused means the member stepped aside from that vote, usually because of a conflict of interest. This covers only the votes on file, so it is not an attendance rate. {howCommon(m.city)} The rest are not counted here.</p>
      </section>

      <section aria-labelledby="record">
        <h2 id="record">Votes by subject</h2>
        <p className="lede">Open a subject to see each vote.</p>
        <div className="folds">
          {topics.map((t) => {
            const of = votes.filter((v) => (v.topic ?? 'Other') === t), c = (p: Position) => of.filter((v) => v.votes[id] === p && !standIn(v, id)).length
            const early = of.filter((v) => beforeJoining(v, id)).length, rest = of.length - early - c('yes') - c('no')
            return (
              <details key={t} className="fold">
                <summary><span className="name">{t}</span> <span className="how">{of.length} {of.length === 1 ? 'vote' : 'votes'}: {c('yes')} yes, {c('no')} no{rest > 0 && `, ${rest} other`}{early > 0 && `, ${early} before joining`}</span></summary>
                <ul className="entries">{of.map((v) => <MemberVote key={v.id} vote={v} id={id} />)}</ul>
              </details>
            )
          })}
        </div>
        <p className="note">“Other” means abstained, recused, absent or not recorded. Statements are paraphrased.</p>
      </section>

      <section aria-labelledby="alike">
        <h2 id="alike">Members who voted the same way</h2>
        <p><Link href={`/together#${slug(id)}`} className="primary">See the chart</Link></p>
        <p className="lede">A percentage means little without the number behind it. Several of these votes came from the same meeting, so they are not separate proof.</p>
        <table className="alike">
          <thead><tr><th scope="col">Member</th><th scope="col">Same vote</th><th scope="col">Out of</th><th scope="col">Meetings</th><th scope="col">Votes in common</th></tr></thead>
          <tbody>{pairs.map(({ o, same, shared, days }) => <tr key={o.id}><th scope="row"><Link href={`/members/${slug(o.id)}`}>{called(o.id)}</Link></th><td>{Math.round((same / shared) * 100)}%</td><td>{same} of {shared}</td><td>{days}</td><td>{strength(shared)}</td></tr>)}</tbody>
        </table>
        <p className="note">Voting alike does not show friendship, coordination or motive. With under 10 votes in common, the percentage means very little.</p>
      </section>
      <CopyLink path={`/members/${slug(id)}`} label={`Copy a link to ${called(id)}`} />
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: data.officials.map((o) => ({ params: { slug: slug(o.id) } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { id: data.officials.find((o) => slug(o.id) === params!.slug)!.id } })
