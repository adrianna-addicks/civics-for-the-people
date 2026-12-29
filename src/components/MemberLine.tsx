import { called, describe, formatDate, kindOf, seatVote, standIn, type Official, type Vote } from '../lib/council'
import { Said } from './Said'
import { useShorter } from './Shorter'
import { Takeaways } from './Takeaways'

export type Part = 'know' | 'order' | 'said'
const PARTS: [Part, string][] = [['know', 'Summary'], ['order', 'Vote by vote'], ['said', 'What they said']]

interface Props {
  members: Official[]; votes: Vote[]; selected: string | null
  onSelect: (id: string | null) => void; onOpen: (id: string) => void
  part: Part; onPart: (p: Part) => void
}

const list = (names: string[]) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

/** Left when the result matched this member's vote, right when it did not, middle when they did not vote yes or no. */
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

export function MemberLine({ members, votes, selected, onSelect, onOpen, part, onPart }: Props) {
  const person = members.find((m) => m.id === selected) ?? members[0]
  const { shown: rows, pick, more } = useShorter(votes, 10)
  const lanes = rows.map((v) => lane(v, person.id))

  return (
    <section aria-labelledby="follow">
      <h2 id="follow">One member’s votes</h2>
      <p className="lede">Pick someone, then pick what you want to see.</p>
      <div className="topics people" role="group" aria-label="Member">
        {members.map((m) => <button key={m.id} aria-pressed={m.id === person.id} onClick={() => onSelect(m.id)}>{called(m.id)}</button>)}
      </div>
      <div className="parts" role="group" aria-label={`${called(person.id)}’s record`}>
        {PARTS.map(([p, words]) => <button key={p} aria-pressed={part === p} onClick={() => onPart(p)}>{words}</button>)}
      </div>
      {part === 'know' && <Takeaways id={person.id} />}
      {part === 'said' && <Said key={person.id} id={person.id} votes={votes} />}
      {part === 'order' && <>
      <p className="lede">Newest first. The line runs left when the result matched {called(person.id)}’s vote, right when it didn’t, and down the middle when they didn’t vote yes or no.</p>
      {pick}
      <div className="path-head" aria-hidden="true"><span>Result matched their vote</span><span>Result didn’t match</span></div>
      <ol className="path">
        {rows.map((v, i) => {
          const p = v.votes[person.id]
          const sided = p === 'yes' || p === 'no'
          const reason = v.said.find((s) => s.who === person.id)
          const temp = standIn(v, person.id)
          const withThem = members.filter((m) => m.id !== person.id && kindOf(p) !== 'absent' && seatVote(v, m.id) === p)
            .map((m) => { const t = standIn(v, m.id); return t ? `${t.name}${t.as && ' (temporary)'}` : called(m.id) })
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
                {reason ? <p className="why">{reason.text}</p> : kindOf(p) !== 'absent' && !withThem.length && <p className="why">No reason on file.</p>}
              </div>
            </li>
          )
        })}
      </ol>
      {more}
      </>}
    </section>
  )
}
