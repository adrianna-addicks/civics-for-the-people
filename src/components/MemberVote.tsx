import Link from 'next/link'
import { describe, formatDate, kindOf, result, type Position, type Vote } from '../lib/council'
import { Seal } from './Seal'

const WORD: Record<Position, string> = { yes: 'Yes', no: 'No', abstain: 'Abstained', absent: 'Absent', recused: 'Recused', 'on leave': 'On leave' }

/** One member on one decision, as a coupon: the vote on the stub, the decision and the reason beside it.
 *  `seat` shows the seat's vote even when a temporary member cast it. */
export function MemberVote({ vote, id, seat }: { vote: Vote; id: string; seat?: Position }) {
  const Title = seat ? 'h3' : 'h4'
  const temp = vote.temporary?.holds === id ? vote.temporary : null
  const said = temp ? [] : vote.said.filter((s) => s.who === id)
  const position = seat ?? vote.votes[id]
  const away = temp && !seat
  const kind = kindOf(position)
  const tone = away || (kind !== 'yes' && kind !== 'no') ? 'other' : kind
  return (
    <li className={`coupon ${tone}`}>
      <div className="stub">
        <p className="sr">{away ? 'Not in the seat' : describe(position)}</p>
        <div aria-hidden="true"><Seal tone={tone} big={away ? 'Not seated' : WORD[position]} /></div>
        <p>It {result(vote).toLowerCase()}</p>
      </div>
      <div className="face">
        <p className="date">{formatDate(vote.date)}</p>
        <Title><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></Title>
        <p className="what-it-was">{vote.description}</p>
        {temp && <p className="note">{seat ? `Cast by ${temp.name}, a temporary member.` : `${temp.name}, a temporary member, held the seat.`}</p>}
        {said.length > 0 && (
          <div className="why-it">
            <p className="why-label">The reason given</p>
            {said.map((s) => <p key={s.text}>{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}
          </div>
        )}
      </div>
    </li>
  )
}
