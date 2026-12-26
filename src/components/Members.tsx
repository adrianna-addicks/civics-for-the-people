import Link from 'next/link'
import { called, describe, formatDate, fullName, seatLabel, slug, type Official, type Vote } from '../lib/council'
import { CopyLink } from './CopyLink'
import { Sources } from './Sources'

interface Props { members: Official[]; votes: Vote[]; open: string | null; onOpen: (id: string | null) => void }

export function Members({ members, votes, open, onOpen }: Props) {
  return (
    <section aria-labelledby="members">
      <h2 id="members">Member by member</h2>
      <p className="lede">Open a name to see what they said beside how they voted.</p>
      <div className="members">
        {members.map((m) => {
          const said = votes.flatMap((v) => v.said.filter((s) => s.who === m.id).map((s) => ({ ...s, vote: v })))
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
                    <ul className="said">
                      {said.map((s) => (
                        <li key={s.vote.id + s.text}>
                          <strong>{s.vote.title}</strong> <span className="how">{formatDate(s.vote.date)}, {describe(s.vote.votes[m.id]).toLowerCase()}</span>
                          <br />{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a>
                        </li>
                      ))}
                    </ul>
                  ) : <p>No statements on these votes have been added yet.</p>}
                  {silent.length > 0 && <p className="quiet">Also voted, with no statement on file: {silent.map((v) => `${v.short} (${describe(v.votes[m.id]).toLowerCase().replace('voted ', '')})`).join(', ')}.</p>}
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
