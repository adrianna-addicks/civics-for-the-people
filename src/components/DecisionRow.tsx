import Link from 'next/link'
import { FOLLOW, followUp, formatDate, result, sat, stageOf, type Vote } from '../lib/council'
import { Badge } from './Badge'

export function DecisionRow({ vote, level = 'h3' }: { vote: Vote; level?: 'h3' | 'h4' }) {
  const H = level
  return (
    <li className="entry">
      <p className={`chit ${vote.passed ? 'passed' : 'failed'}`}><span className="sr">{result(vote)}</span><span aria-hidden="true">{vote.passed ? 'Passed' : 'Failed'}<strong>{vote.tally.yes}{'\u2060\u2013\u2060'}{vote.tally.no}</strong>{sat(vote) && <small>{sat(vote)}</small>}</span></p>
      <div>
        <H><Link href={`/decisions/${vote.id}`}>{vote.title}</Link></H>
        <p>{vote.description}</p>
        <p className="date">{formatDate(vote.date)}{stageOf(vote) && `, ${stageOf(vote)} vote`} <Badge vote={vote} />{followUp(vote) && <span className={`follow ${followUp(vote)}`}>{FOLLOW[followUp(vote)!].label}</span>}</p>
      </div>
    </li>
  )
}
