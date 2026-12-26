import { formatDate, kindOf, result, type Official, type Vote } from '../lib/council'

interface Props {
  members: Official[]; votes: Vote[]; selected: string | null
  onSelect: (id: string | null) => void; onOpen: (id: string) => void
}

const STEP = 16
const LANE = 11 * STEP + 12
const GAP = 60
const DEEP = LANE * 2 + GAP
const LONG = 72

/** Yes votes fill up from the middle and no votes fill down. Lines keep their order where they can, so they cross less. */
function places(members: Official[], votes: Vote[]) {
  let last = members.map((_, i) => i)
  return votes.map((v) => {
    const y: number[] = []
    const kinds = members.map((m) => kindOf(v.votes[m.id]))
    const group = (...k: string[]) => members.map((_, i) => i).filter((i) => k.includes(kinds[i])).sort((a, b) => last[a] - last[b] || a - b)
    group('yes').forEach((i, n, all) => { y[i] = LANE - 12 - (all.length - 1 - n) * STEP })
    group('abstain', 'absent').forEach((i, n, all) => { y[i] = LANE + GAP / 2 + (n - (all.length - 1) / 2) * 12 })
    group('no').forEach((i, n) => { y[i] = LANE + GAP + 12 + n * STEP })
    last = y
    return y
  })
}

const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : n ? `${n} times` : 'zero times')

export function MemberLine({ members, votes, selected, onSelect, onOpen }: Props) {
  const line = [...votes].sort((a, b) => a.date.localeCompare(b.date))
  const ys = places(members, line)
  const who = members.findIndex((m) => m.id === selected)
  const person = members[who]
  const count = (k: string) => line.filter((v) => kindOf(v.votes[person.id]) === k).length
  const length = line.length * LONG

  // The same drawing runs across on wide screens and down on phones, with yes on the left.
  const drawing = (down: boolean) => {
    const at = (along: number, y: number) => (down ? `${y} ${along}` : `${along} ${y}`)
    const path = (i: number) => ys.map((y, c) => {
      const x = (c + 0.5) * LONG
      if (!c) return `M${at(8, y[i])}L${at(x, y[i])}`
      const mid = c * LONG
      return `C${at(mid, ys[c - 1][i])} ${at(mid, y[i])} ${at(x, y[i])}`
    }).join('') + `L${at(length - 8, ys[ys.length - 1][i])}`
    const lane = (from: number, name: string) => down
      ? <rect className={name} x={from} y={0} width={LANE} height={length} />
      : <rect className={name} x={0} y={from} width={length} height={LANE} />
    return (
      <svg viewBox={down ? `0 0 ${DEEP} ${length}` : `0 0 ${length} ${DEEP}`} preserveAspectRatio="none" aria-hidden="true">
        {lane(0, 'yes')}{lane(LANE + GAP, 'no')}
        {members.map((m, i) => i !== who && <path key={m.id} d={path(i)} />)}
        {person && <path key={person.id} className="on" d={path(who)} />}
      </svg>
    )
  }
  const dots = (down: boolean) => person && line.map((v, c) => {
    const along = `${((c + 0.5) / line.length) * 100}%`, across = `${(ys[c][who] / DEEP) * 100}%`
    return <i key={v.id} className={`dot ${kindOf(v.votes[person.id])}`} style={down ? { top: along, left: across } : { left: along, top: across }} />
  })

  return (
    <section aria-labelledby="follow">
      <h2 id="follow">Follow one member</h2>
      <p className="lede">{line.length} votes, oldest first. A line goes to yes, to no, or through the middle when the member abstained or was not there. Its exact height within yes or no means nothing.</p>
      <div className="topics people" role="group" aria-label="Member">
        {members.map((m) => <button key={m.id} aria-pressed={m.id === selected} onClick={() => onSelect(m.id === selected ? null : m.id)}>{m.id}</button>)}
      </div>
      <p className="reading" aria-live="polite">
        {person
          ? <><strong>{person.name}</strong>, {person.seat}, voted yes {times(count('yes'))} and no {times(count('no'))}.{count('abstain') > 0 && ` Abstained ${times(count('abstain'))}.`}{count('absent') > 0 && ` Did not vote ${times(count('absent'))}.`}</>
          : 'Choose a name to follow their line. Choose a vote to read about it.'}
      </p>
      <div className="line">
        <div className="lanes" aria-hidden="true"><span>Yes</span><span>Out</span><span>No</span></div>
        <div className="plot">
          <div className="across">{drawing(false)}{dots(false)}</div>
          <div className="down">{drawing(true)}{dots(true)}</div>
        </div>
        <ol className="stops" style={{ '--n': line.length } as React.CSSProperties}>
          {line.map((v) => (
            <li key={v.id}><button onClick={() => onOpen(v.id)}>
              <span className="title">{v.short}</span>
              <span className="date"><span className="sr">{formatDate(v.date)}. </span>{result(v)}</span>
              {person && <span className="sr">{person.id}: {v.votes[person.id]}</span>}
            </button></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
