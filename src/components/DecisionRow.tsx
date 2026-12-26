import Link from 'next/link'
import { formatDate, headline, result, type Vote } from '../lib/council'
import { Badge } from './Badge'

export function DecisionRow({ vote }: { vote: Vote }) {
  return (
    <li className="entry">
      <p className={`chit ${vote.passed ? 'passed' : 'failed'}`}><span className="sr">{result(vote)}</span><span aria-hidden="true">{vote.passed ? 'Passed' : 'Failed'}<strong>{vote.tally.yes}{'\u2060\u2013\u2060'}{vote.tally.no}</strong></span></p>
      <div>
        <h3><Link href={`/decisions/${vote.id}`}>{headline(vote)}</Link></h3>
        <p className="plainly">{vote.title}</p>
        <p>{vote.description}</p>
        <p className="date">{formatDate(vote.date)} <Badge vote={vote} /></p>
      </div>
    </li>
  )
}
