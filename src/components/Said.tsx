import Link from 'next/link'
import { called, data, describe, kindOf, slug, type Vote } from '../lib/council'
import { CopyLink } from './CopyLink'
import { MemberVote } from './MemberVote'
import { Sources } from './Sources'

/** Everything on file that one member has said about these votes, then the votes with no reason on file. */
export function Said({ id, votes }: { id: string; votes: Vote[] }) {
  const m = data.officials.find((o) => o.id === id)!
  const said = votes.filter((v) => v.said.some((s) => s.who === id))
  const silent = votes.filter((v) => ['yes', 'no', 'abstain'].includes(v.votes[id]) && !v.said.some((s) => s.who === id))
  return (
    <div className="profile">
      {m.status && <div><p>{m.status}</p>{m.statusSource && <Sources items={[m.statusSource]} />}</div>}
      {said.length > 0 ? <ul className="cards-list">{said.map((v) => <MemberVote key={v.id} vote={v} id={id} />)}</ul> : <p>No statements on these votes have been added yet.</p>}
      {silent.length > 0 && (
        <details>
          <summary><span>{silent.length} more {silent.length === 1 ? 'vote' : 'votes'} with no reason on file</span></summary>
          <ul className="mv-short">{silent.map((v) => <li key={v.id}><strong className={`chip ${kindOf(v.votes[id])}`}>{describe(v.votes[id])}</strong><Link href={`/decisions/${v.id}`}>{v.title}</Link></li>)}</ul>
        </details>
      )}
      <p><Link href={`/members/${slug(id)}`}>Open the full record for {called(id)}</Link></p>
      <CopyLink path={`/members/${slug(id)}`} label={`Copy a link to ${called(id)}`} />
    </div>
  )
}
