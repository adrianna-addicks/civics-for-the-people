import Link from 'next/link'
import { describe, formatDate, kindOf, result, type Position, type Vote } from '../lib/council'
import { Paddle, WORD } from './Paddles'

/** One member on one decision. A vote with a reason on file gets a paddle and the reason; one without gets a single slim row.
 *  `seat` shows the seat's vote even when a temporary member cast it. These use the plain title, not the headline. */
export function MemberVote({ vote, id, seat }: { vote: Vote; id: string; seat?: Position }) {
  const Title = seat ? 'h3' : 'h4'
  const temp = vote.temporary?.holds === id ? vote.temporary : null
  const said = temp ? [] : vote.said.filter((s) => s.who === id)
  const position = seat ?? vote.votes[id]
  const away = temp && !seat
  const word = away ? 'Not seated' : WORD[position]
  const outcome = `It ${result(vote).toLowerCase()}`
  const title = <Title><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></Title>
  const spoken = <span className="sr">{away ? 'Not in the seat' : describe(position)}</span>

  if (!said.length) return (
    <li className="slim">
      <p className={`tag ${away ? 'absent' : kindOf(position)}`}>{spoken}<span aria-hidden="true">{word}</span></p>
      <div>
        {title}
        <p>{vote.description}{temp && (seat ? ` Cast by ${temp.name}, a temporary member.` : ` ${temp.name}, a temporary member, held the seat.`)}</p>
        <p className="date">{formatDate(vote.date)}. {outcome}.</p>
      </div>
    </li>
  )
  return (
    <li className="entry">
      <div className="lone">{spoken}<Paddle position={position} word={word} /></div>
      <div>
        {title}
        <p>{vote.description}</p>
        <div className="why-it">
          <p className="why-label">The reason given</p>
          {said.map((s) => <p key={s.text}>{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}
        </div>
        <p className="date">{formatDate(vote.date)}. {outcome}.</p>
      </div>
    </li>
  )
}
