import { agreement, describe, formatDate, kindOf, seatVote, type Official, type Vote } from '../lib/council'

interface Props {
  members: Official[]; votes: Vote[]; selected: string | null
  onSelect: (id: string | null) => void; onOpen: (id: string) => void
}

const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`)
const list = (names: string[]) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

/** Left when council decided the way this member voted, right when it decided the other way, middle when they took no side. */
function lane(v: Vote, id: string) {
  const p = v.votes[id]
  if (p !== 'yes' && p !== 'no') return 50
  return (p === 'yes') === v.passed ? 20 : 80
}

/** One row's share of a smooth curve: from halfway above, through this row, to halfway below. */
function piece(before: number | undefined, here: number, after: number | undefined) {
  const a = before === undefined ? here : (before + here) / 2
  const b = after === undefined ? here : (here + after) / 2
  const top = before === undefined ? `M${here} 50` : `M${a} 0C${(here + a) / 2} 12.5 ${here} 25 ${here} 50`
  return top + (after === undefined ? '' : `C${here} 75 ${(here + b) / 2} 87.5 ${b} 100`)
}

export function MemberLine({ members, votes, selected, onSelect, onOpen }: Props) {
  const person = members.find((m) => m.id === selected) ?? members[0]
  const rows = [...votes].sort((a, b) => a.date.localeCompare(b.date))
  const lanes = rows.map((v) => lane(v, person.id))
  const same = lanes.filter((x) => x === 20).length, other = lanes.filter((x) => x === 80).length, out = lanes.length - same - other

  const others = members.filter((m) => m.id !== person.id).map((m) => ({ id: m.id, ...agreement(person.id, m.id, votes) })).filter((o) => o.shared >= votes.length / 3)
  const best = Math.max(...others.map((o) => o.rate))
  const closest = others.filter((o) => o.rate === best)

  return (
    <section aria-labelledby="follow">
      <h2 id="follow">Follow one member</h2>
      <p className="lede">When did council decide the way this member voted, when did it go the other way, and who stood with them?</p>
      <div className="topics people" role="group" aria-label="Member">
        {members.map((m) => <button key={m.id} aria-pressed={m.id === person.id} onClick={() => onSelect(m.id)}>{m.id}</button>)}
      </div>
      <div className="finding" aria-live="polite">
        <p className="big-line">Council decided the way {person.name} voted {other ? `${times(same)}, and the other way ${times(other)}` : `every time: ${same} of ${same} votes`}.</p>
        <p>
          {out > 0 && `${person.id} took no side ${times(out)}. `}
          {closest.length === 1
            ? `The closest match was ${closest[0].id}: the same vote ${closest[0].same === closest[0].shared ? `all ${closest[0].shared}` : `${closest[0].same} of the ${closest[0].shared}`} times both took part.`
            : `The closest matches were ${list(closest.map((o) => o.id))}.`}
        </p>
      </div>
      <div className="path-head" aria-hidden="true"><span>Council decided the same way</span><span>Council decided the other way</span></div>
      <ol className="path">
        {rows.map((v, i) => {
          const p = v.votes[person.id]
          const sided = p === 'yes' || p === 'no'
          const temp = v.temporary?.holds === person.id ? v.temporary : null
          const withThem = members.filter((m) => m.id !== person.id && kindOf(p) !== 'absent' && seatVote(v, m.id) === p)
            .map((m) => (v.temporary?.holds === m.id ? `${v.temporary.name} (temporary)` : m.id))
          return (
            <li key={v.id}>
              <div className="track" aria-hidden="true">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={piece(lanes[i - 1], lanes[i], lanes[i + 1])} /></svg>
                <i className={sided ? undefined : 'none'} style={{ left: `${lanes[i]}%` }} />
              </div>
              <div className="about-vote">
                <button onClick={() => onOpen(v.id)}>{v.title}</button>
                <p><span className="date">{formatDate(v.date)}.</span> {v.description}</p>
              </div>
              <div className="stand">
                <p>
                  {!temp && <i className={`mark ${kindOf(p)}`} aria-hidden="true" />}
                  <span>{temp ? `${temp.name} held this seat` : <strong>{describe(p)}</strong>}. It {v.passed ? 'passed' : 'failed'} {v.tally.yes}{'\u2060–\u2060'}{v.tally.no}.</span>
                </p>
                {kindOf(p) !== 'absent' && <p className="with">{withThem.length ? <>With {list(withThem)}</> : p === 'abstain' ? 'No one else abstained' : 'No one else voted this way'}</p>}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
