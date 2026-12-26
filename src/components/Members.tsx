import Link from 'next/link'
import { called, describe, fullName, kindOf, seatLabel, slug, type Official, type Vote } from '../lib/council'
import { CopyLink } from './CopyLink'
import { MemberVote } from './MemberVote'
import { Sources } from './Sources'

interface Props { members: Official[]; votes: Vote[]; open: string | null; onOpen: (id: string | null) => void }

export function Members({ members, votes, open, onOpen }: Props) {
  return (
    <section aria-labelledby="members">
      <h2 id="members">Member by member</h2>
      <p className="lede">Open a name to see what each decision was, how they voted and why.</p>
      <div className="members">
        {members.map((m) => {
          const said = votes.filter((v) => v.said.some((s) => s.who === m.id))
          const silent = votes.filter((v) => ['yes', 'no', 'abstain'].includes(v.votes[m.id]) && !v.said.some((s) => s.who === m.id))
          const isOpen = open === m.id
          return (
            <div key={m.id} id={`member-${slug(m.id)}`} className="member">
              <h3>
                <button aria-expanded={isOpen} onClick={() => onOpen(isOpen ? null : m.id)}>
                  <span className="full">{fullName(m)}</span>
                  <span className="seat">{seatLabel(m)}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="profile">
                  {m.status && <div><p>{m.status}</p>{m.statusSource && <Sources items={[m.statusSource]} />}</div>}
                  {said.length > 0 ? (
                    <ul className="cards-list">
                      {said.map((v) => <MemberVote key={v.id} vote={v} id={m.id} />)}
                    </ul>
                  ) : <p>No statements on these votes have been added yet.</p>}
                  {silent.length > 0 && (
                    <div>
                      <h4 className="mv-more">Also voted, with no reason on file</h4>
                      <ul className="mv-short">
                        {silent.map((v) => <li key={v.id}><strong className={`chip ${kindOf(v.votes[m.id])}`}>{describe(v.votes[m.id])}</strong><Link href={`/decisions/${v.id}`}>{v.title}</Link></li>)}
                      </ul>
                    </div>
                  )}
                  <p><Link href={`/members/${slug(m.id)}`}>Open the full record for {called(m.id)}</Link></p>
                  <CopyLink path={`/members/${slug(m.id)}`} label={`Copy a link to ${called(m.id)}`} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
