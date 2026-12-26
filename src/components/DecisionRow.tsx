import Link from 'next/link'
import { formatDate, result, type Vote } from '../lib/council'
import { Badge } from './Badge'
import { outcomeSeal, Seal } from './Seal'

export function DecisionRow({ vote }: { vote: Vote }) {
  const seal = outcomeSeal(vote)
  return (
    <li className={`coupon ${seal.tone}`}>
      <div className="stub">
        <p className="sr">{result(vote)}</p>
        <div aria-hidden="true"><Seal {...seal} /></div>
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
