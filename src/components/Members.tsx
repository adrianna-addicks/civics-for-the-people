import { agreement, describe, formatDate, slug, type Official, type Vote } from '../lib/council'
import { Sources } from './Sources'

const list = (names: string[]) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

interface Props { members: Official[]; votes: Vote[]; open: string | null; onOpen: (id: string | null) => void }

export function Members({ members, votes, open, onOpen }: Props) {
  return (
    <section aria-labelledby="members">
      <h2 id="members">Member by member</h2>
      <p className="lede">Open a name to see what they said beside how they voted.</p>
      <div className="members">
        {members.map((m) => {
          const others = members.filter((o) => o.id !== m.id).map((o) => ({ id: o.id, ...agreement(m.id, o.id, votes) })).filter((o) => o.shared >= votes.length / 3)
          const best = Math.max(...others.map((o) => o.rate)), worst = Math.min(...others.map((o) => o.rate))
          const who = (r: number) => list(others.filter((o) => o.rate === r).map((o) => o.id))
          const said = votes.flatMap((v) => v.said.filter((s) => s.who === m.id).map((s) => ({ ...s, vote: v })))
          const isOpen = open === m.id
          return (
            <div key={m.id} id={`member-${slug(m.id)}`} className="member">
              <h3>
                <button aria-expanded={isOpen} onClick={() => onOpen(isOpen ? null : m.id)}>
                  <span className="full">{m.name}</span>
                  <span className="seat">{m.seat}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="profile">
                  <p>On these votes, most often agrees with {who(best)} ({Math.round(best * 100)}%) and least often with {who(worst)} ({Math.round(worst * 100)}%).</p>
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
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
