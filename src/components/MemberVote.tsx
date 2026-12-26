import Link from 'next/link'
import { describe, formatDate, kindOf, result, type Position, type Vote } from '../lib/council'
import { Medal } from './Medal'

const WORD: Record<Position, string> = { yes: 'Yes', no: 'No', abstain: 'Abstained', absent: 'Absent', recused: 'Recused', 'on leave': 'On leave' }

/** One member on one decision. A vote with a reason on file gets a full card and medal; one without gets a single slim row.
 *  `seat` shows the seat's vote even when a temporary member cast it. */
export function MemberVote({ vote, id, seat }: { vote: Vote; id: string; seat?: Position }) {
  const Title = seat ? 'h3' : 'h4'
  const temp = vote.temporary?.holds === id ? vote.temporary : null
  const said = temp ? [] : vote.said.filter((s) => s.who === id)
  const position = seat ?? vote.votes[id]
  const away = temp && !seat
  const kind = kindOf(position)
  const tone = away || (kind !== 'yes' && kind !== 'no') ? 'other' : kind
  const word = away ? 'Not seated' : WORD[position]
  const outcome = `It ${result(vote).toLowerCase()}`
  const title = <Title><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></Title>
  const spoken = <span className="sr">{away ? 'Not in the seat' : describe(position)}</span>

  if (!said.length) return (
    <li className={`slim ${tone}`}>
      <p className="tag">{spoken}<span aria-hidden="true">{word}</span></p>
      <div>
        {title}
        <p>{vote.description}{temp && (seat ? ` Cast by ${temp.name}, a temporary member.` : ` ${temp.name}, a temporary member, held the seat.`)}</p>
        <p className="date">{formatDate(vote.date)}. {outcome}.</p>
      </div>
    </li>
  )
  return (
    <li className={`card ${tone}`}>
      <div className="stub">
        <p>{spoken}</p>
        <div aria-hidden="true"><Medal tone={tone} big={word} /></div>
      </div>
      <div className="face">
        <p className="date">{formatDate(vote.date)}. {outcome}.</p>
        {title}
        <p className="what-it-was">{vote.description}</p>
        <div className="why-it">
          <p className="why-label">The reason given</p>
          {said.map((s) => <p key={s.text}>{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a></p>)}
        </div>
      </div>
    </li>
  )
}
