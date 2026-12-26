import { fullName, kindOf, seatLabel, type Official, type Vote } from '../lib/council'

const HEAD = { yes: 'voted yes', no: 'voted no', abstain: 'abstained', absent: 'did not vote' }
const WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven']

/** What members said, sorted by how they voted. */
export function Reasons({ vote, members }: { vote: Vote; members: Official[] }) {
  if (!vote.said.length) return <p>No statements on this vote have been added yet.</p>
  const first = vote.said[0].source
  const oneSource = vote.said.every((s) => s.source.url === first.url)
  const sides = (['yes', 'no', 'abstain', 'absent'] as const)
    .map((kind) => ({ kind, said: members.flatMap((m) => vote.said.filter((s) => s.who === m.id && kindOf(vote.votes[m.id]) === kind).map((s) => ({ ...s, member: m }))) }))
    .filter((s) => s.said.length)
  return (
    <>
      <div className="reasons">
        {sides.map(({ kind, said }) => (
          <div key={kind} className="side">
            <h4 className={kind}>{kind === 'absent' ? 'Did not vote' : `${WORDS[vote.tally[kind]]} ${HEAD[kind]}`}</h4>
            <ul>
              {said.map((s) => (
                <li key={s.who + s.text}>
                  <strong>{fullName(s.member)}</strong> <span className="how">{seatLabel(s.member)}</span>
                  <br />{s.text}{!oneSource && <> <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="sources">Paraphrased{oneSource && <> from <a href={first.url} target="_blank" rel="noreferrer">{first.label}</a></>}. Members with no statement on file are not shown.</p>
    </>
  )
}
