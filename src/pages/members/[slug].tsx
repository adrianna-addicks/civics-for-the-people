import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { CopyLink } from '../../components/CopyLink'
import { Layout } from '../../components/Layout'
import { Sources } from '../../components/Sources'
import { byCity, called, data, describe, districtNumber, formatDate, fullName, kindOf, meetings, membersOf, result, seatLabel, sharedVotes, slug, strength, type Position } from '../../lib/council'

export default function Member({ id }: { id: string }) {
  const m = data.officials.find((o) => o.id === id)!
  const votes = byCity(m.city)
  const n = (p: Position) => votes.filter((v) => v.votes[id] === p && v.temporary?.holds !== id).length
  const notSeated = votes.filter((v) => v.temporary?.holds === id).length
  const took = n('yes') + n('no') + n('abstain')
  const topics = [...new Set(votes.map((v) => v.topic ?? 'Other'))]
  const pairs = membersOf(m.city).filter((o) => o.id !== id).map((o) => ({ o, ...sharedVotes(id, o.id, votes) })).sort((a, b) => b.same / b.shared - a.same / a.shared || b.shared - a.shared)
  const d = districtNumber(m)
  const counts: [string, number][] = [['Voted yes', n('yes')], ['Voted no', n('no')], ['Abstained', n('abstain')], ['Stepped aside', n('recused')], ['On leave', n('on leave')], ['Absent', n('absent')], ['Seat held by someone else', notSeated]]
  return (
    <Layout title={fullName(m)} path={`/members/${slug(id)}`} description={`How ${fullName(m)} voted when the ${m.city} council split, what they said, and where to check it.`}>
      <p className="crumb"><Link href={m.city === 'Austin' ? '/votes#austin' : '/districts'}>{m.city}</Link> <span>{seatLabel(m)}</span></p>
      <h1>{fullName(m)}</h1>
      <p className="intro">Took part in {took} of {votes.length} votes that split the {m.city} council, from {meetings(votes)} meetings.{m.city === 'San Antonio' && d > 0 && <> <Link href={`/districts/${d}`}>See District {d}</Link></>}</p>
      {m.status && <div className="status"><p>{m.status}</p>{m.statusSource && <Sources items={[m.statusSource]} />}</div>}

      <section aria-labelledby="part">
        <h2 id="part">Taking part</h2>
        <dl className="counts">{counts.filter(([, c]) => c > 0).map(([label, c]) => <div key={label}><dt>{label}</dt><dd>{c}</dd></div>)}</dl>
        <p className="note">Missing a vote, stepping aside and abstaining are different things, and none of them is a no. This covers only the votes on file, so it is not an attendance rate.</p>
      </section>

      <section aria-labelledby="record">
        <h2 id="record">Votes by subject</h2>
        {topics.map((t) => (
          <div key={t} className="topic">
            <h3>{t}</h3>
            <ul className="seatvotes">
              {votes.filter((v) => (v.topic ?? 'Other') === t).map((v) => {
                const temp = v.temporary?.holds === id ? v.temporary : null
                const said = v.said.filter((s) => s.who === id)
                return (
                  <li key={v.id}>
                    <p className="how-voted">{temp ? <strong>Not in the seat</strong> : <><i className={`mark ${kindOf(v.votes[id])}`} aria-hidden="true" /><strong>{describe(v.votes[id])}</strong></>}</p>
                    <div>
                      <h4><Link href={`/decisions/${v.id}`}>{v.title}</Link></h4>
                      <p className="date">{formatDate(v.date)}. {result(v)}.{temp && ` ${temp.name}, a temporary member, held the seat.`}</p>
                      {said.map((s) => <p key={s.text}>{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <p className="note">Statements are paraphrased.</p>
      </section>

      <section aria-labelledby="alike">
        <h2 id="alike">Who voted the same way</h2>
        <p className="lede">A percentage means little without the number behind it. Several of these votes came from the same meeting, so they are not separate proof.</p>
        <table className="alike">
          <thead><tr><th scope="col">Member</th><th scope="col">Same vote</th><th scope="col">Out of</th><th scope="col">Meetings</th><th scope="col">How much to trust it</th></tr></thead>
          <tbody>{pairs.map(({ o, same, shared, days }) => <tr key={o.id}><th scope="row"><Link href={`/members/${slug(o.id)}`}>{called(o.id)}</Link></th><td>{Math.round((same / shared) * 100)}%</td><td>{same} of {shared}</td><td>{days}</td><td>{strength(shared)}</td></tr>)}</tbody>
        </table>
        <p className="note">Voting alike does not show friendship, coordination or motive. Under 10 shared votes is thin evidence; under 30 is limited.</p>
      </section>
      <CopyLink path={`/members/${slug(id)}`} label={`Copy a link to ${called(id)}`} />
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: data.officials.map((o) => ({ params: { slug: slug(o.id) } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { id: data.officials.find((o) => slug(o.id) === params!.slug)!.id } })
