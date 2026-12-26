import Link from 'next/link'
import { formatDate, headline, result, type Vote } from '../lib/council'
import { Badge } from './Badge'

export function DecisionRow({ vote, level = 'h3' }: { vote: Vote; level?: 'h3' | 'h4' }) {
  const H = level
  return (
    <li className="entry">
      <p className={`chit ${vote.passed ? 'passed' : 'failed'}`}><span className="sr">{result(vote)}</span><span aria-hidden="true">{vote.passed ? 'Passed' : 'Failed'}<strong>{vote.tally.yes}{'\u2060\u2013\u2060'}{vote.tally.no}</strong></span></p>
      <div>
        <H><Link href={`/decisions/${vote.id}`}>{headline(vote)}</Link></H>
        <p className="plainly">{vote.title}</p>
        <p>{vote.description}</p>
        <p className="date">{formatDate(vote.date)} <Badge vote={vote} /></p>
      </div>
    </li>
  )
}
