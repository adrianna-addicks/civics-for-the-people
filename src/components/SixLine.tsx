import type { CSSProperties } from 'react'
import { called, kindOf, needed, seatVote, standIn, type Official, type Vote } from '../lib/council'

const ORDER = ['yes', 'abstain', 'no', 'absent']

const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']

/** Every seat with yes votes first, and a line after the last yes it needed. */
export function SixLine({ vote, members }: { vote: Vote; members: Official[] }) {
  const seats = members
    .filter((m) => vote.votes[m.id] !== 'no tie')
    .map((m) => ({ name: standIn(vote, m.id)?.name.match(/(De los )?\S+$/)?.[0] ?? called(m.id), kind: kindOf(seatVote(vote, m.id)), blank: seatVote(vote, m.id) === 'unrecorded' }))
    .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind))
  const { yes } = vote.tally, need = needed(vote)
  return (
    <figure className="six">
      <figcaption>
        <strong>{vote.city === 'San Antonio' || vote.city === 'Austin' || vote.needed ? 'It takes' : 'This one took'} {WORDS[need]}.</strong> {yes >= need ? `This got ${yes} yes votes.` : yes === need - 1 ? 'This fell one yes vote short.' : `This got ${yes}.`}
      </figcaption>
      <ol style={{ '--seats': seats.length } as CSSProperties}>{seats.map((s, i) => <li key={s.name} className={i === need - 1 ? `${s.kind} bar` : s.kind}>{s.name.replace('-', '-\u200b')}<span className="sr">: {s.blank ? 'not recorded' : s.kind}</span></li>)}</ol>
    </figure>
  )
}
