import { agreement, winning, type Official, type Vote } from '../lib/council'
import { Sources } from './Sources'

const list = (names: string[]) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

export function Members({ members, votes }: { members: Official[]; votes: Vote[] }) {
  const rows = members
    .map((m) => {
      const others = members.filter((o) => o.id !== m.id).map((o) => ({ id: o.id, ...agreement(m.id, o.id, votes) }))
        .filter((o) => o.shared >= votes.length / 3)
      const best = Math.max(...others.map((o) => o.rate)), worst = Math.min(...others.map((o) => o.rate))
      const at = (r: number) => ({ names: list(others.filter((o) => o.rate === r).map((o) => o.id)), pct: Math.round(r * 100) })
      return { m, ...winning(m.id, votes), most: at(best), least: at(worst) }
    })
    .sort((a, b) => b.won / b.cast - a.won / a.cast)

  return (
    <section aria-labelledby="members">
      <h2 id="members">Member by member</h2>
      <p className="lede">Ordered by how often each person’s side won. Open a name for what they have said and who they vote with.</p>
      <div className="members">
        {rows.map(({ m, won, cast, most, least }) => (
          <details key={m.id}>
            <summary>
              <span className="full">{m.name}</span>
              <span className="seat">{m.seat}</span>
              <span className="won">
                <span className="bar" aria-hidden="true"><i style={{ width: `${(won / cast) * 100}%` }} /></span>
                Won {won} of {cast}
              </span>
            </summary>
            <div className="profile">
              <p>Votes most often with {most.names} ({most.pct}%) and least often with {least.names} ({least.pct}%).</p>
              {m.label && <p>Described as {m.label} in {m.labelSource === 'news coverage' ? 'news coverage' : `the ${m.labelSource}`}.</p>}
              {m.status && <div><p>{m.status}</p>{m.statusSource && <Sources items={[m.statusSource]} />}</div>}
              {m.statements.length > 0
                ? <ul>{m.statements.map((s) => <li key={s.text}>{s.text}<Sources items={[s.source]} /></li>)}</ul>
                : <p>No public statements on these votes have been added yet.</p>}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
