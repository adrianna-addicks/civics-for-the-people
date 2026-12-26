import Link from 'next/link'
import { Badge } from './Badge'
import { formatDate, result, type Vote } from '../lib/council'

export function DecisionRow({ vote }: { vote: Vote }) {
  return (
    <li className="decision">
      <p className="date">{formatDate(vote.date)}</p>
      <div>
        <h3><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></h3>
        <p>{vote.description}</p>
      </div>
      <p className="outcome"><strong>{result(vote)}</strong><Badge vote={vote} /></p>
    </li>
  )
}
