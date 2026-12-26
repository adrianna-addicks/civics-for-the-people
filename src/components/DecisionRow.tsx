import Link from 'next/link'
import { formatDate, result, type Vote } from '../lib/council'
import { Badge } from './Badge'
import { Medal, outcomeMedal } from './Medal'

export function DecisionRow({ vote }: { vote: Vote }) {
  const medal = outcomeMedal(vote)
  return (
    <li className={`card ${medal.tone}`}>
      <div className="stub">
        <p className="sr">{result(vote)}</p>
        <div aria-hidden="true"><Medal {...medal} /></div>
      </div>
      <div className="face">
        <p className="date">{formatDate(vote.date)}</p>
        <h3><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></h3>
        <p className="what-it-was">{vote.description}</p>
        <p className="record"><Badge vote={vote} /></p>
      </div>
    </li>
  )
}
