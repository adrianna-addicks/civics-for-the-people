import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { Badge } from '../../components/Badge'
import { CopyLink } from '../../components/CopyLink'
import { Layout } from '../../components/Layout'
import { Reasons } from '../../components/Reasons'
import { outcomeSeal, Seal } from '../../components/Seal'
import { SixLine } from '../../components/SixLine'
import { Sources } from '../../components/Sources'
import { called, data, EVIDENCE, evidenceOf, formatDate, membersOf, result, slug, type Vote } from '../../lib/council'

const KIND: Record<string, string> = {
  Motion: 'A motion is a request for council to act. If it fails, nothing changes.',
  'Motion to postpone': 'This asked only for more time. It did not decide the issue itself.',
  Amendment: 'An amendment changes a proposal before the final vote. It is not the final vote.',
  Resolution: 'A resolution states a position or directs staff. It does not write a law.',
  Ordinance: 'An ordinance is a local law or a formal approval, such as a budget or a purchase.',
  Censure: 'A censure is a formal reprimand. It does not remove anyone from office.',
}

export default function Decision({ id }: { id: string }) {
  const vote = data.votes.find((v) => v.id === id) as Vote
  const members = membersOf(vote.city)
  const same = data.votes.filter((v) => v.city === vote.city && v.date === vote.date && v.topic === vote.topic && v.id !== id)
  const away = members.filter((m) => !['yes', 'no', 'abstain'].includes(vote.votes[m.id]) && vote.temporary?.holds !== m.id)
  const e = evidenceOf(vote)
  return (
    <Layout title={vote.title} path={`/decisions/${id}`} description={`${vote.description} ${result(vote)}, ${formatDate(vote.date)}. Who voted for it, why, and what happened next.`}>
      <p className="crumb"><Link href="/decisions">Decisions</Link> <span>{vote.city}, {formatDate(vote.date)}</span></p>
      <div className="certificate plate">
        <div>
          <h1>{vote.title}</h1>
          <p className="intro">{vote.description}</p>
          <p className="verdict"><strong className="sr">{result(vote)}</strong>{vote.tally.abstain > 0 && <span>{vote.tally.abstain} abstained</span>}<Badge vote={vote} /></p>
        </div>
        <div aria-hidden="true"><Seal size="large" {...outcomeSeal(vote)} /></div>
      </div>

      <div className="facts">
        {vote.instrument && <div><h2>What kind of vote was it?</h2><p>{KIND[vote.instrument]}{vote.number && ` City number ${vote.number}.`}</p></div>}
        <div><h2>What did it do?</h2><p>{vote.outcome}</p></div>
        {vote.didNot && <div><h2>What did it not do?</h2><p>{vote.didNot}</p></div>}
        <div><h2>What happened next?</h2><p>{vote.next ?? 'Not tracked yet. This page does not know whether the decision has been carried out.'}</p></div>
      </div>

      <section aria-labelledby="who">
        <h2 id="who">Who voted for it, and why</h2>
        <SixLine vote={vote} members={members} />
        {vote.temporary && <p>{vote.temporary.seat} was held that day by a temporary member, {vote.temporary.name}.</p>}
        {away.length > 0 && <p>Did not vote: {away.map((m) => `${called(m.id)} (${vote.votes[m.id] === 'recused' ? 'stepped aside' : vote.votes[m.id]})`).join(', ')}. That is not a no vote.</p>}
        {vote.note && <p>{vote.note}</p>}
        <Reasons vote={vote} members={members} />
      </section>

      {same.length > 0 && (
        <section aria-labelledby="same">
          <h2 id="same">Part of the same debate</h2>
          <p>These votes happened the same day on the same subject. They are linked, so they are not separate proof of a pattern.</p>
          <ul className="plain">{same.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}>{v.title}</Link>, {result(v).toLowerCase()}</li>)}</ul>
        </section>
      )}

      <section aria-labelledby="evidence">
        <h2 id="evidence">The evidence</h2>
        <p><strong>{EVIDENCE[e].label}.</strong> {vote.conflict ?? EVIDENCE[e].means}</p>
        <Sources items={vote.sources} />
        {vote.topic === 'Arena' && <p><Link href="/arena">See where this fits in the arena case file</Link></p>}
        <CopyLink path={`/decisions/${id}`} label="Copy a link to this decision" />
        <p className="note">See any member’s record: {members.map((m, i) => <span key={m.id}>{i > 0 && ', '}<Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link></span>)}</p>
      </section>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: data.votes.map((v) => ({ params: { id: v.id } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { id: params!.id as string } })
