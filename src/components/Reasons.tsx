import { fullName, kindOf, seatLabel, type Official, type Vote } from '../lib/council'

const HEAD = { yes: 'voted yes', no: 'voted no', abstain: 'abstained', absent: 'did not vote' }
const WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen']

/** What members said, sorted by how they voted. */
export function Reasons({ vote, members }: { vote: Vote; members: Official[] }) {
  if (!vote.said.length) return <p>No statements from members are on file for this vote. Many city records list only how members voted.</p>
  const first = vote.said[0].source
  const oneSource = vote.said.every((s) => s.source.url === first.url)
  const sides = (['yes', 'no', 'abstain', 'absent'] as const)
    .map((kind) => ({ kind, said: [...members.flatMap((m) => vote.said.filter((s) => s.who === m.id && kindOf(vote.votes[m.id]) === kind).map((s) => ({ ...s, name: fullName(m), seat: seatLabel(m) }))), ...[...(vote.temporary ? [vote.temporary] : []), ...(vote.former ?? [])].flatMap((f) => vote.said.filter((s) => s.who === f.id && kindOf(f.vote) === kind).map((s) => ({ ...s, name: f.name, seat: `${f.seat} then` })))] }))
    .filter((s) => s.said.length || ((s.kind === 'yes' || s.kind === 'no') && vote.tally[s.kind] > 0))
  return (
    <>
      <div className="reasons">
        {sides.map(({ kind, said }) => (
          <div key={kind} className="side">
            <h4 className={kind}>{kind === 'absent' ? 'Did not vote' : `${WORDS[vote.tally[kind]] ?? vote.tally[kind]} ${HEAD[kind]}`}</h4>
            {!said.length && <p>No reason on file from the {vote.tally[kind as 'yes' | 'no'] === 1 ? 'member' : 'members'} who {HEAD[kind]}.</p>}
            {said.length > 0 && <ul>
              {said.map((s) => (
                <li key={s.who + s.text}>
                  <strong>{s.name}</strong> <span className="how">{s.seat}</span>
                  <br />{s.text}{!oneSource && <> <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></>}
                </li>
              ))}
            </ul>}
          </div>
        ))}
      </div>
      <p className="sources">Paraphrased{oneSource && <> from <a href={first.url} target="_blank" rel="noreferrer">{first.label}</a></>}. Members with no statement on file are not shown.</p>
    </>
  )
}
