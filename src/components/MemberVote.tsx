import Link from 'next/link'
import { describe, formatDate, kindOf, result, type Position, type Vote } from '../lib/council'

/** One member on one decision: what it was, how they voted, then why.
 *  `seat` shows the seat's vote even when a temporary member cast it. */
export function MemberVote({ vote, id, seat }: { vote: Vote; id: string; seat?: Position }) {
  const Title = seat ? 'h3' : 'h4'
  const temp = vote.temporary?.holds === id ? vote.temporary : null
  const said = temp ? [] : vote.said.filter((s) => s.who === id)
  const position = seat ?? vote.votes[id]
  return (
    <li className="mv">
      <p className="date">{formatDate(vote.date)}</p>
      <Title><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></Title>
      <p className="mv-what">{vote.description}</p>
      <p className="mv-vote">
        {temp && !seat ? <strong className="chip absent">Not in the seat</strong> : <strong className={`chip ${kindOf(position)}`}>{describe(position)}</strong>}
        <span>It {result(vote).toLowerCase()}{temp && (seat ? `. Cast by ${temp.name}, a temporary member.` : `. ${temp.name}, a temporary member, held the seat.`)}</span>
      </p>
      {said.length > 0 && (
        <div className="mv-why">
          <p className="mv-label">The reason given</p>
          {said.map((s) => <p key={s.text}>{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}
        </div>
      )}
    </li>
  )
}
