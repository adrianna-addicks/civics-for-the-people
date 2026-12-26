import { called, kindOf, seatVote, type Official, type Vote } from '../lib/council'

const ORDER = ['yes', 'abstain', 'no', 'absent']

/** Eleven seats with yes votes first, and a line after the sixth. */
export function SixLine({ vote, members }: { vote: Vote; members: Official[] }) {
  const seats = members
    .map((m) => ({ name: vote.temporary?.holds === m.id ? vote.temporary.name.split(' ').pop()! : called(m.id), kind: kindOf(seatVote(vote, m.id)) }))
    .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind))
  const { yes } = vote.tally
  return (
    <figure className="six">
      <figcaption>
        <strong>It takes six.</strong> {yes >= 6 ? `This got ${yes} yes votes.` : yes === 5 ? 'This fell one yes vote short.' : `This got ${yes}.`}
      </figcaption>
      <ol>{seats.map((s) => <li key={s.name} className={s.kind}>{s.name.replace('-', '-\u200b')}<span className="sr">: {s.kind}</span></li>)}</ol>
    </figure>
  )
}
