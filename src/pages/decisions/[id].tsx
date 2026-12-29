import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { CityName } from '../../components/CityName'
import { CopyLink } from '../../components/CopyLink'
import { PhoneVote } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { PairCard } from '../../components/PairCard'
import { Paddles } from '../../components/Paddles'
import { Reasons } from '../../components/Reasons'
import { Scoreboard } from '../../components/Scoreboard'
import { Sources } from '../../components/Sources'
import { called, data, EVIDENCE, evidenceOf, formatDate, heldBy, membersOf, standIn, tiesOnly, result, slug, yesMeant, type Vote, neither } from '../../lib/council'
import { pairsFor } from '../../lib/links-between'

/** Letters in the longest word, which sets how big the headline can be. */
const longest = (title: string) => Math.max(...title.split(/[\s–-]+/).map((w) => w.length))

const KIND: Record<string, string> = {
  Motion: 'A motion is a request for council to act. If it fails, nothing changes.',
  'Motion to postpone': 'This asked only for more time. It did not decide the issue itself.',
  'Motion to amend': 'This asked to change a proposal before the final vote.',
  'Motion to delete': 'This asked to take an item off the agenda.',
  'Motion to deny': 'This asked council to say no.',
  Amendment: 'An amendment changes a proposal before the final vote. It is not the final vote.',
  Resolution: 'A resolution is a formal decision, such as an approval, a policy or an instruction to staff. It does not write a law.',
  Ordinance: 'An ordinance is a local law or a formal approval, such as a budget or a purchase.',
  Variance: 'A variance is permission to skip a city rule in one case.',
  'Conditional use permit': 'This kind of permit allows something the zoning does not, with conditions.',
  'Site plan': 'A site plan shows what can be built on a property and where.',
  Rezoning: 'Zoning decides what can be built or opened on a piece of land.',
  Censure: 'A censure is a formal reprimand. It does not remove anyone from office.',
}

export default function Decision({ id }: { id: string }) {
  const vote = data.votes.find((v) => v.id === id) as Vote
  const members = membersOf(vote.city)
  const same = data.votes.filter((v) => v.city === vote.city && v.date === vote.date && v.topic === vote.topic && v.id !== id)
  const away = members.filter((m) => !['yes', 'no', 'abstain'].includes(vote.votes[m.id]) && !standIn(vote, m.id) && vote.votes[m.id] !== 'before' && vote.votes[m.id] !== 'unrecorded' && vote.votes[m.id] !== 'no tie' && vote.votes[m.id] !== 'recused')
  const out = members.filter((m) => vote.votes[m.id] === 'recused')
  const blank = members.filter((m) => vote.votes[m.id] === 'unrecorded')
  const e = evidenceOf(vote)
  return (
    <Layout title={vote.title} path={`/decisions/${id}`} image={`/cards/${id}.png`} description={`${vote.description} ${result(vote)}, ${formatDate(vote.date)}. How members voted, why, and what happened next.`} phone={<PhoneVote vote={vote} />}>
      <div className="band story-top">
        <div>
          <p className="crumb"><Link href="/decisions">All votes</Link> <CityName city={vote.city} /> <span>{formatDate(vote.date)}</span></p>
          <h1 style={{ '--longest': longest(vote.title) } as CSSProperties}><span className="slab">{vote.title}</span></h1>
          <p className="intro">{vote.description}{yesMeant(vote) && <> <strong>{yesMeant(vote)}</strong></>}</p>
          {vote.instrument && <p className="note">{KIND[vote.instrument]}{vote.number && (vote.number.startsWith('Item ') ? ` Agenda item${/ (to|and) /.test(vote.number) ? 's' : ''} ${vote.number.slice(5)}.` : ` City number ${vote.number}.`)}</p>}
        </div>
        <Scoreboard vote={vote} />
      </div>

      <section aria-labelledby="who">
        <h2 id="who">How members voted, and why</h2>
        <div className="stage"><Paddles vote={vote} members={members} /></div>
        {heldBy(vote).map((s) => <p key={s}>{s}</p>)}
        {out.length > 0 && <p>Recused: {out.map((m) => called(m.id)).join(', ')}.</p>}
        {away.length > 0 && <p>Did not vote: {away.map((m) => `${called(m.id)} (${vote.votes[m.id]})`).join(', ')}. That’s not a no.</p>}
        {neither(vote).says && <p>{neither(vote).says}</p>}
        {members.some((m) => vote.votes[m.id] === 'no tie') && <p>{vote.city}’s mayor votes only to break a tie, and there was no tie to break.</p>}
        {members.some((m) => tiesOnly(m) && vote.votes[m.id] !== 'no tie') && <p>{vote.city}’s mayor votes only to break a tie. This was one of those votes.</p>}
        {blank.length > 0 && <p>Not recorded: {blank.map((m) => called(m.id)).join(', ')}. The city’s record does not say whether or how {blank.length === 1 ? 'this person' : 'these people'} voted.</p>}
        {vote.note && <p>{vote.note}</p>}
        <Reasons vote={vote} members={members} />
      </section>

      {pairsFor(id).length > 0 && (
        <section aria-labelledby="fits">
          <h2 id="fits">Related votes</h2>
          <ul className="pairs">{pairsFor(id).map((p) => <PairCard key={p.a + p.b} pair={p} level="h3" />)}</ul>
          <p className="note">These labels compare what the decisions say and do, not why anyone voted. <Link href="/patterns">See all related votes</Link></p>
        </section>
      )}

      {same.length > 0 && (
        <section aria-labelledby="same">
          <h2 id="same">Other votes that day on this subject</h2>
          <p>These votes are connected, so do not count them as separate evidence of a pattern.</p>
          <ul className="plain">{same.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}>{v.title}</Link>, {result(v).toLowerCase()}</li>)}</ul>
        </section>
      )}

      <section aria-labelledby="evidence">
        <h2 id="evidence">Sources</h2>
        <p><strong>{EVIDENCE[e].label}.</strong> {vote.conflict ?? EVIDENCE[e].means}</p>
        {vote.cityList && <p>Every member’s vote here also matches <a href="https://data.austintexas.gov/d/3c89-i35a">{vote.city}’s own voting list</a>, compared on {formatDate(vote.cityList)}.</p>}
        <Sources items={vote.sources} />
        <CopyLink path={`/decisions/${id}`} label="Copy a link to this decision" />
        <p className="note">See any member’s record: {members.map((m, i) => <span key={m.id}>{i > 0 && ', '}<Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link></span>)}</p>
      </section>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: data.votes.map((v) => ({ params: { id: v.id } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { id: params!.id as string } })
