import Link from 'next/link'
import { called, describe, kindOf, seatVote, slug, standIn, type Official, type Position, type Vote } from '../lib/council'

export const WORD: Record<Position, string> = { yes: 'Yes', no: 'No', abstain: 'Abstained', absent: 'Absent', recused: 'Recused', 'on leave': 'On leave', before: 'Not yet', unrecorded: 'Not recorded', 'no tie': 'No tie' }

export function Paddle({ position, word = WORD[position] }: { position: Position; word?: string }) {
  return <span className={`paddle ${word === WORD[position] ? kindOf(position) : 'absent'}`} aria-hidden="true"><span className="disc">{word}</span></span>
}

const ORDER = { yes: 0, no: 1, abstain: 2, absent: 3 }

/** The whole council holding up its votes: yes first, then no, then anyone who did neither. */
export function Paddles({ vote, members }: { vote: Vote; members: Official[] }) {
  const row = members.map((m) => ({ m, position: seatVote(vote, m.id), stand: standIn(vote, m.id)?.name ?? null }))
    .sort((a, b) => ORDER[kindOf(a.position)] - ORDER[kindOf(b.position)])
  return (
    <ul className="paddles">
      {row.map(({ m, position, stand }) => (
        <li key={m.id}>
          <Paddle position={position} />
          <span className="name">{stand ?? <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link>}</span>
          <span className="sr">{describe(position)}</span>
        </li>
      ))}
    </ul>
  )
}
